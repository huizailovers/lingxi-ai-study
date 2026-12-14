(async () => {
  const BASE = (() => {
    const src = [...document.querySelectorAll('script[src]')]
      .map(s => s.getAttribute('src'))
      .find(s => s && s.includes('uploads.js'));
    if (!src) return '';
    const path = new URL(src, location.href).pathname;
    return path.replace(/\/uploads\.js$/, '');
  })();
  const grid = document.querySelector('#course-grid');
  const detail = document.querySelector('#detail');
  const upload = new URLSearchParams(location.search).get('upload');
  const anime = document.querySelector('[data-style]').dataset.style === 'anime';

  function element(tag, className, text = '') {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  }

  function cover(category, className) {
    const image = element('img', className);
    image.src = `assets/cat-${category}.jpg`;
    image.alt = '';
    return image;
  }

  const labels = {article: '图文', video: '视频', attachment: '附件'};

  function card({id, category, title, description, type}) {
    const [, name] = categories.find(([number]) => number === category);
    const article = element('article', 'course uploaded');
    article.append(cover(category, 'course-thumb'));
    const body = anime ? article : element('div', 'course-body');
    if (!anime) article.append(body);
    const meta = element('div', 'meta');
    meta.append(element('span', 'category-label', name), element('span', 'course-type', labels[type]));
    const link = element('a', anime ? 'link' : 'btn link', '查看课程 →');
    link.href = 'course.html?upload=' + id;
    link.setAttribute('aria-label', '查看课程，' + title);
    body.append(meta, element('h3', '', title), element('p', '', description), link);
    return article;
  }

  function content({id, type, body, image_count, filename}) {
    const section = element('section', 'course-content');
    const url = BASE + '/files/' + id;
    if (type === 'article') {
      section.append(element('h2', '', '课程正文'), element('p', 'article-text', body));
      for (let index = 0; index < image_count; index++) {
        const image = element('img', 'article-image');
        image.src = url + '/' + index;
        image.alt = '课程配图 ' + (index + 1);
        section.append(image);
      }
    } else if (type === 'video') {
      const video = element('video', '');
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.src = url;
      section.append(element('h2', '', '课程视频'), video);
    } else {
      const download = element('a', anime ? 'link' : 'btn primary', '下载课程文件 ↓');
      download.href = url;
      download.download = filename;
      section.append(element('h2', '', '课程文件'), element('p', 'filename', filename), download);
    }
    return section;
  }

  function showCourse(course) {
    const {category, title, description, type} = course;
    const [, name, summary] = categories.find(([number]) => number === category);
    const back = document.querySelector('#back');
    back.href = `category-${category}.html`;
    document.title = title + '｜灵犀AI学院';
    detail.classList.add('uploaded');
    const body = anime ? detail : element('div', 'paper');
    if (anime) {
      detail.append(cover(category, 'detail-category-thumb'));
    } else {
      back.textContent = name;
      const figure = element('figure', '');
      const caption = element('figcaption', '');
      caption.append(element('strong', '', name), element('p', '', summary));
      figure.append(cover(category, 'detail-category-thumb'), caption);
      detail.append(body, figure);
    }
    const intro = element('section', '');
    intro.append(element('h2', '', '课程简介'), element('p', 'description', description));
    const categoryLink = element('a', 'detail-category-link', '← 回到所属分类');
    categoryLink.href = back.href;
    body.append(element('div', 'meta', category + ' · ' + name + ' · ' + labels[type]), element('h1', '', title),
                intro, content(course), categoryLink);
  }

  if (!grid && upload === null) return;
  const key = grid ? location.pathname.match(/category-(\d{2})/)[1] : upload;
  try {
    if (!grid && !/^[a-f0-9]{32}$/.test(key)) throw new Error();
    const response = await fetch(BASE + '/courses/' + key);
    if (!response.ok) throw new Error();
    const rows = await response.json();
    if (grid) {
      if (!rows.length) return;
      if (!anime) document.querySelector('#course-heading').textContent = '课程列表';
      grid.prepend(...rows.map(card));
    } else {
      showCourse(rows[0]);
    }
  } catch {
    if (detail) {
      document.title = '课程详情｜灵犀AI学院';
      document.querySelector('.crumb')?.remove();
      detail.textContent = '找不到课程或读取失败，请返回分类页重试。';
    }
  }
})();
