const current = document.querySelector('main').dataset.category;
const [, categoryName, , key] = categories.find(([id]) => id === current);

document.querySelector('.category-nav').innerHTML = categories.map(([id, name]) => `
  <a class="category-nav-link" href="category-${id}.html" ${id === current ? 'aria-current="page"' : ''}>
    <span>${id}</span> ${name}
  </a>
`).join('');

document.getElementById('course-grid').innerHTML = courses[key].map(([title, description], i) => `
  <article class="course">
    <img class="course-thumb" src="assets/course-${current}-${i}.jpg" alt="">
    <div class="course-body">
      <div class="meta"><span class="tag">示例</span><span class="category-label">${categoryName}</span></div>
      <h3>${title}</h3>
      <p>${description}</p>
      <a class="btn link" href="course.html?cat=${current}&key=${key}&i=${i}" aria-label="查看示例说明，${title}">查看示例说明 →</a>
    </div>
  </article>
`).join('');
