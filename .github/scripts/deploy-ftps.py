"""Publish the portfolio archive into a directory-scoped FTPS account."""

from concurrent.futures import ThreadPoolExecutor
from contextlib import suppress
import ftplib
import os
from pathlib import Path
import ssl
import sys
from urllib.parse import quote
from urllib.request import Request, urlopen
from uuid import uuid4


def upload(ftp, site, files):
    directories = {parent for file in files for parent in file.parents if parent.parts}
    for directory in sorted(directories, key=lambda path: (len(path.parts), path)):
        remote = "/" + directory.as_posix()
        try:
            ftp.cwd(remote)
        except ftplib.error_perm:
            ftp.mkd(remote)

    for file in files:
        remote = "/" + file.as_posix()
        temporary = remote.rsplit("/", 1)[0] + f"/.deploy-{uuid4().hex}"
        try:
            with (site / file).open("rb") as source:
                ftp.storbinary(f"STOR {temporary}", source)
            ftp.rename(temporary, remote)
        except ftplib.all_errors:
            with suppress(*ftplib.all_errors):
                ftp.delete(temporary)
            raise


def verify_file(site, file, revision):
    path = "" if file == Path("index.html") else quote(file.as_posix(), safe="/")
    request = Request(
        f"https://elislothower.com/{path}?deployment={revision}",
        headers={"Cache-Control": "no-cache", "User-Agent": "Portfolio deployment verification"},
    )
    with urlopen(request, timeout=25) as response:
        if response.status != 200 or response.read() != (site / file).read_bytes():
            raise ValueError(f"Live content differs from the uploaded file: {file}")


def main(site):
    host, user, password = (
        os.environ.get(f"CPANEL_FTPS_{key}") for key in ("HOST", "USER", "PASSWORD")
    )
    if not all((host, user, password)):
        raise SystemExit("Configure the CPANEL_FTPS_HOST, CPANEL_FTPS_USER and CPANEL_FTPS_PASSWORD Actions secrets.")

    files = [file.relative_to(site) for file in site.rglob("*") if file.is_file()]
    if Path("index.html") not in files:
        raise SystemExit("The deployment package is missing index.html.")
    files.sort(key=lambda file: (file == Path("index.html"), file.suffix == ".html", file))

    try:
        with ftplib.FTP_TLS(context=ssl.create_default_context(), timeout=25) as ftp:
            ftp.connect(host, 21)
            ftp.login(user, password)
            ftp.prot_p()
            upload(ftp, site, files)
    except ftplib.Error as error:
        raise SystemExit(f"FTPS server returned reply {str(error)[:3]} during deployment.") from None

    print(f"Published {len(files)} files over FTPS.", flush=True)
    with ThreadPoolExecutor(max_workers=6) as pool:
        list(pool.map(lambda file: verify_file(site, file, os.environ["GITHUB_SHA"]), files))
    print(f"Verified all {len(files)} files on the live site.", flush=True)


if __name__ == "__main__":
    main(Path(sys.argv[1]))
