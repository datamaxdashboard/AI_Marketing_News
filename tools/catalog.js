document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('.tool-controls').addEventListener('submit', event => event.preventDefault());
  const search = document.querySelector('#tool-search');
  const category = document.querySelector('#tool-category');
  const russia = document.querySelector('#tool-russia');
  const described = document.querySelector('#tool-described');
  const reset = document.querySelector('#tool-reset');
  const count = document.querySelector('#tool-count');
  const empty = document.querySelector('#tool-empty');
  const cards = [...document.querySelectorAll('.tool-card')];
  const update = () => {
    const term = search.value.trim().toLocaleLowerCase('ru-RU');
    let visible = 0;
    for (const card of cards) {
      const matched = (!term || card.dataset.search.includes(term)) &&
        (category.value === 'all' || card.dataset.category === category.value) &&
        (!russia.checked || card.dataset.russia === 'true') &&
        (!described.checked || card.dataset.described === 'true');
      card.hidden = !matched;
      if (matched) visible++;
    }
    count.textContent = 'Найдено: ' + visible + ' из ' + cards.length;
    empty.hidden = visible !== 0;
  };
  for (const control of [search, category, russia, described]) control.addEventListener('input', update);
  reset.addEventListener('click', () => {
    search.value = ''; category.value = 'all'; russia.checked = false; described.checked = false;
    update(); search.focus();
  });
  update();
});
