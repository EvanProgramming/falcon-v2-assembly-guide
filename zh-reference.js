import { tasks } from './stages.js?rev=e4a';
import { zh } from './locale.js?rev=e4a';

if (zh) {
  const clamp = document.querySelector('#step-d3 .figure-btn');
  clamp.dataset.zoom = clamp.querySelector('img').src = 'assets/img/e2/E2-clamps-zh.png';
  for (const row of document.querySelectorAll('article[id^="step-"]')) {
    const task = tasks.find(t => 'step-' + t.id === row.id);
    row.querySelector('.step-label').textContent = '步骤 ' + task.id.toUpperCase();
    const heading = row.querySelector('h4');
    if (!heading.dataset.zhHtml) heading.textContent = task.title;
    const list = row.querySelector('.step-numbers, .step-points');
    const sourceLink = list.querySelector("a");
    list.replaceChildren(...task.notes.map(text => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    }));
    if (sourceLink) {
      sourceLink.textContent = task.id === 'a3' ? '查看检具试装要求' : '查看 DU-BRO 957 说明书';
      list.firstElementChild.append(' ', sourceLink);
    }
  }
  for (const btn of document.querySelectorAll('.figure-btn[data-caption]')) {
    const caption = btn.closest('figure').querySelector('figcaption').textContent;
    btn.dataset.caption = caption;
    btn.querySelector('img').alt = caption;
  }
}
