/* @ds-bundle: {"format": 4, "namespace": "PegahHeidari", "components": [{"name": "PageHome"}, {"name": "PageHomeEnd"}, {"name": "PageHomePhone"}, {"name": "Header"}, {"name": "Hero"}, {"name": "Tickets"}, {"name": "Services"}, {"name": "ProjectCards"}, {"name": "Recommendations"}, {"name": "Steps"}, {"name": "HomeBlog"}, {"name": "Rows"}, {"name": "Quote"}, {"name": "Questions"}, {"name": "Facts"}, {"name": "ArticleText"}, {"name": "Closing"}, {"name": "ShareImage"}, {"name": "Deer"}, {"name": "StickPeople"}, {"name": "NameAndSign"}, {"name": "Buttons"}, {"name": "Marks"}, {"name": "MarginNote"}, {"name": "PageService"}, {"name": "PageWork"}, {"name": "PageCase"}, {"name": "PageBlog"}, {"name": "PageArticle"}, {"name": "PageAbout"}, {"name": "PageStart"}, {"name": "PageNotFound"}]} */
// The only script the website needs. It moves the marks in the before and after tickets, once.
// The text is readable all the time. Without JavaScript, or with "reduce motion" on, the finished state shows.
window.PegahHeidari = (() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  // each open ring travels to its answer and becomes a gold dot
  function moveMarks(box) {
    if (still.matches || box.querySelector('.traveller')) return;
    const from = box.querySelectorAll('.before .list > li'), to = box.querySelectorAll('.after .list > li');
    const base = box.getBoundingClientRect(), size = 13;
    const spot = li => {
      const r = li.getBoundingClientRect(), line = parseFloat(getComputedStyle(li).lineHeight);
      return [r.left - base.left, r.top - base.top + (line - size) / 2];
    };
    from.forEach((li, i) => {
      if (!to[i]) return;
      const [x0, y0] = spot(li), [x1, y1] = spot(to[i]), ring = document.createElement('span');
      ring.className = 'traveller';
      ring.style.left = x0 + 'px';
      ring.style.top = y0 + 'px';
      to[i].classList.add('waiting');
      box.append(ring);
      ring.animate([{ transform: 'none' }, { transform: `translate(${x1 - x0}px, ${y1 - y0}px)` }],
        { duration: 800, delay: 300 + i * 260, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'both' })
        .finished.then(() => { ring.remove(); to[i].classList.remove('waiting'); });
    });
  }

  // play once, when most of the two tickets is on the screen
  function watch(root = document) {
    root.querySelectorAll('.tickets[data-move]').forEach(box => new IntersectionObserver((entries, watcher) => {
      if (entries[0].isIntersecting) { watcher.disconnect(); moveMarks(box); }
    }, { threshold: .6 }).observe(box));
  }

  return { moveMarks, watch };
})();
