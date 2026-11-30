// Topic buttons above the guides. They appear only once there are four posts on two or more topics.
(() => {
  const grid = document.querySelector('.blog-grid');
  const cards = [...grid.querySelectorAll('.blog-post-card')], topic = c => c.querySelector('.blog-meta b')?.textContent;
  const topics = [...new Set(cards.map(topic))].filter(Boolean);
  if (topics.length < 2 || cards.length < 4) return;
  const bar = document.createElement('div');
  bar.className = 'blog-filter';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Topics');
  for (const t of ['All', ...topics]) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = t;
    b.setAttribute('aria-pressed', t === 'All');
    b.onclick = () => {
      cards.forEach(c => { c.hidden = t !== 'All' && topic(c) !== t; });
      [...bar.children].forEach(x => x.setAttribute('aria-pressed', x === b));
    };
    bar.append(b);
  }
  grid.before(bar);
})();
