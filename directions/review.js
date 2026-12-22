const firstDrafts = [
  {
    name: 'Wildflower',
    note: 'I couldn’t for the life of me tell you what the flower had to do with me. That’s where the blue “e” came from.'
  },
  {
    name: 'Orbit',
    note: 'I loved watching this thing change shape. I also think it’s the only thing I’d remember about the site.'
  },
  {
    name: 'Postcards',
    note: 'If you miss “A note on AI,” you’ve missed pretty much everything I wanted to talk about.'
  },
  {
    name: 'Poster',
    note: 'I specifically asked for “Hi, I’m Eli” to be the first thing you saw. I didn’t anticipate being quite this loud about it.'
  }
];

function draftGallery() {
  return `
    <section class="drafts" aria-labelledby="draft-title">
      <h2 id="draft-title">I asked AI to design this very website <em>five different ways.</em></h2>
      <p>Here are four of the first drafts. Open one to see what bothered me.</p>
      <div class="draft-list">
        ${firstDrafts.map(({name}) => `
          <button aria-haspopup="dialog" aria-label="Review ${name}">
            <img src="drafts/${name.toLowerCase()}.webp" loading="lazy" width="1280" height="800" alt="">
            <span>${name}${outbound}</span>
          </button>`).join('')}
      </div>
    </section>
    <dialog class="review" aria-labelledby="review-title" aria-describedby="critique">
      <header>
        <h2 id="review-title"></h2>
        <button class="mark-toggle" aria-pressed="true">Show mark</button>
        <button class="close" aria-label="Close review" autofocus>×</button>
      </header>
      <div class="draft-view"></div>
      <div class="comment">
        <p id="critique"></p>
        <button class="next-draft">Next draft →</button>
      </div>
    </dialog>`;
}

function setupReviews() {
  const dialog = portfolio.querySelector('.review');
  const view = dialog.querySelector('.draft-view');
  const toggle = dialog.querySelector('.mark-toggle');
  let current = 0;
  let marked = true;

  function updateMark() {
    view.querySelector('iframe').contentDocument.documentElement.classList.toggle('reviewing', marked);
    toggle.setAttribute('aria-pressed', String(marked));
    toggle.textContent = marked ? 'Hide mark' : 'Show mark';
  }

  function loadDraft(index) {
    current = index;
    const {name, note} = firstDrafts[index];
    dialog.querySelector('#review-title').textContent = name;
    dialog.querySelector('#critique').textContent = note;
    const frame = document.createElement('iframe');
    frame.title = name + ' portfolio draft';
    frame.src = 'draft.html#' + name.toLowerCase();
    frame.onload = () => {
      if (!frame.isConnected) return;
      updateMark();
      frame.contentDocument.addEventListener('keydown', event => {
        if (event.key === 'Escape') dialog.close();
      });
    };
    view.replaceChildren(frame);
  }

  portfolio.querySelectorAll('.draft-list button').forEach((button, index) => {
    button.onclick = () => {
      marked = true;
      dialog.showModal();
      loadDraft(index);
    };
  });
  toggle.onclick = () => {
    marked = !marked;
    updateMark();
  };
  dialog.querySelector('.next-draft').onclick = () => loadDraft((current + 1) % firstDrafts.length);
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
  dialog.onclose = () => view.replaceChildren();
}
