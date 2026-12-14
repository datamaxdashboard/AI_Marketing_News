document.addEventListener('DOMContentLoaded', () => {
  const input = document.querySelector('#rubric-search');
  const status = document.querySelector('#rubric-search-count');
  const empty = document.querySelector('#rubric-search-empty');
  if (!input || !status || !empty) return;
  const sections = [...document.querySelectorAll('.global-rubrics .rubric-section')];
  const label = count => count + ' ' + (count % 10 === 1 && count % 100 !== 11 ? 'материал' :
    [2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100) ? 'материала' : 'материалов');
  const update = () => {
    const query = input.value.trim().toLocaleLowerCase('ru-RU');
    let total = 0;
    for (const section of sections) {
      let sectionCount = 0;
      for (const row of section.querySelectorAll('.story-row')) {
        const found = !query || row.textContent.toLocaleLowerCase('ru-RU').includes(query);
        row.hidden = !found;
        if (found) sectionCount++;
      }
      section.hidden = sectionCount === 0;
      total += sectionCount;
    }
    status.textContent = label(total);
    empty.hidden = total !== 0;
  };
  input.addEventListener('input', update);
  update();
});
