// Renders CHAPTER_DATA.rq (official end-of-chapter review questions) and CHAPTER_DATA.mcq into the page.

function renderRQ(list, mountId){
  const mount = document.getElementById(mountId);
  if(!mount) return;
  list.forEach((q) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-head">
        <span class="qtag mono">Review Question ${q.num}</span>
      </div>
      <p class="qprompt">${q.q}</p>
      <textarea class="scratch" placeholder="Jot your answer here before revealing the model answer\u2026"></textarea>
      <button class="reveal-btn" type="button">Reveal answer</button>
      <div class="answer">
        <span class="stamp">ANSWER</span>
        <div class="answer-body">${q.a}</div>
      </div>
    `;
    const btn = card.querySelector('.reveal-btn');
    const ans = card.querySelector('.answer');
    btn.addEventListener('click', () => {
      const shown = ans.classList.toggle('shown');
      btn.textContent = shown ? 'Hide answer' : 'Reveal answer';
    });
    mount.appendChild(card);
  });
}

function renderMCQ(list, mountId){
  const mount = document.getElementById(mountId);
  if(!mount) return;
  list.forEach((q, i) => {
    const card = document.createElement('div');
    card.className = 'mcq-card';
    const optsHtml = q.options.map((opt, oi) => `
      <li class="opt" data-index="${oi}">
        <span class="letter mono">${String.fromCharCode(65+oi)}</span>
        <span>${opt}</span>
      </li>
    `).join('');
    card.innerHTML = `
      <div class="card-head">
        <span class="qtag mono">MCQ ${i+1}</span>
      </div>
      <p class="qprompt">${q.q}</p>
      <ul class="opt-list">${optsHtml}</ul>
      <div class="mcq-explain">
        <span class="verdict"></span>
        <div class="answer-body">${q.explain}</div>
      </div>
    `;
    const opts = card.querySelectorAll('.opt');
    const explain = card.querySelector('.mcq-explain');
    const verdict = card.querySelector('.verdict');
    let answered = false;
    opts.forEach(opt => {
      opt.addEventListener('click', () => {
        if(answered) return;
        answered = true;
        const idx = parseInt(opt.dataset.index, 10);
        opts.forEach(o => {
          o.classList.add('disabled');
          const oi = parseInt(o.dataset.index, 10);
          if(oi === q.correct){ o.classList.add('correct'); }
          else if(oi === idx){ o.classList.add('incorrect'); }
          else { o.classList.add('dim'); }
        });
        explain.classList.add('shown');
        if(idx === q.correct){
          verdict.textContent = 'Correct';
          verdict.className = 'verdict right';
        } else {
          verdict.textContent = 'Not quite';
          verdict.className = 'verdict wrong';
        }
      });
    });
    mount.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if(typeof CHAPTER_DATA !== 'undefined'){
    renderRQ(CHAPTER_DATA.rq, 'frq-mount');
    renderMCQ(CHAPTER_DATA.mcq, 'mcq-mount');
  }
  // Generic reveal-toggle for any hand-authored .reveal-btn / .answer pair
  // (used by the past-paper page, which builds its own question cards in HTML).
  document.querySelectorAll('[data-toggle]').forEach(btn => {
    const target = document.getElementById(btn.getAttribute('data-toggle'));
    if(!target) return;
    btn.addEventListener('click', () => {
      const shown = target.classList.toggle('shown');
      btn.textContent = shown ? btn.dataset.hideLabel : btn.dataset.showLabel;
    });
  });
});
