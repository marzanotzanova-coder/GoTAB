/* Shared by the student's cabinet (dashboard.html) and the course page (standard-blocks.html):
   which lesson is done, which one is next, and the bottom bar on phones. */
(function () {
  var ru = (window.goLang || localStorage.getItem('lang')) === 'ru';
  var T = ru ? {
    lesson: 'Урок', now: 'Текущий урок', next: 'Следующий урок', done: 'Пройден', wait: 'На проверке', start: 'Начать', go: 'Продолжить', open: 'Открыть уроки', diag: 'Пройти диагностический тест',
    allDone: 'Все уроки пройдены', passed: 'Пройдено', of: 'из', none: 'Уроков пока нет. Как только учитель добавит урок, он появится здесь.', loading: 'Загрузка…', failed: 'Уроки не загрузились. Обновите страницу.', grade: 'класс',
    home: 'Кабинет', lessons: 'Уроки', help: 'Помощь', openFile: 'Открыть задание',
    sec: { video: 'Видеоурок', task: 'Задание', extra: 'Доп. материал', test: 'Тест', upload: 'Сдать задание' }, subj: { algebra: 'Алгебра', geometry: 'Геометрия', math: 'Математика' }
  } : {
    lesson: 'Сабақ', now: 'Қазіргі сабақ', next: 'Келесі сабақ', done: 'Өтілді', wait: 'Тексерілуде', start: 'Бастау', go: 'Жалғастыру', open: 'Сабақтарды ашу', diag: 'Диагностикалық тестке өту',
    allDone: 'Барлық сабақ өтілді', passed: 'Өтілді', of: '/', none: 'Әзірге сабақ жоқ. Мұғалім сабақ қосқанда осында шығады.', loading: 'Жүктелуде…', failed: 'Сабақтар жүктелмеді. Бетті жаңартып көріңіз.', grade: 'сынып',
    home: 'Кабинет', lessons: 'Сабақтар', help: 'Көмек', openFile: 'Файлды ашу',
    sec: { video: 'Видеосабақ', task: 'Тапсырма', extra: 'Қосымша', test: 'Тест', upload: 'Тапсырма жүктеу' }, subj: { algebra: 'Алгебра', geometry: 'Геометрия', math: 'Математика' }
  };

  function tenPoint(item) {
    var v = Number(item && item.grade || 0); if (!(v > 0)) return 0;
    var c = String(item.course || '').toLowerCase();
    return Math.round(Math.min(10, (v > 10 || c === 'base' || c === 'baza' || c === 'premium') ? v / 10 : v) * 10) / 10;
  }
  // lessons: [{block,title}], progress: "data" of /api/progress/summary. A lesson is done once it is graded or its homework is sent.
  function states(lessons, progress) {
    var list = (lessons || []).map(function (l) {
      var p = (progress || {})['10_algebra_' + l.block], g = tenPoint(p), s = String(p && p.status || '').toLowerCase();
      return { block: Number(l.block), title: String(l.title || ''), grade: g, state: g || s === 'graded' || s === 'checked' ? 'done' : (s === 'uploaded' || s === 'reviewing') ? 'wait' : 'todo' };
    }).sort(function (a, b) { return a.block - b.block; });
    var cur = list.filter(function (l) { return l.state === 'todo'; })[0] || null;
    return { list: list, current: cur, passed: list.filter(function (l) { return l.state === 'done'; }).length, begun: list.some(function (l) { return l.state !== 'todo'; }), total: list.length };
  }
  function courseUrl(previewId, block, sec) {
    var q = new URLSearchParams(); if (previewId) q.set('previewStudentId', previewId); if (block) q.set('lesson', block); if (sec) q.set('sec', sec);
    var s = q.toString(); return 'standard-blocks.html' + (s ? '?' + s : '');
  }
  function gradeKind(g) { return g >= 8 ? 'good' : g >= 6 ? 'info' : g >= 4 ? 'warn' : 'bad'; }
  window.GoApp = { t: T, states: states, tenPoint: tenPoint, courseUrl: courseUrl, gradeKind: gradeKind };

  document.querySelectorAll('[data-app-t]').forEach(function (el) { el.textContent = T[el.getAttribute('data-app-t')]; });
  // phones: a short language switch, so it fits beside the logo
  var lang = document.querySelector('.student-course #langSelect');
  if (lang && window.matchMedia('(max-width:960px)').matches) { lang.options[0].textContent = 'ҚАЗ'; lang.options[1].textContent = 'РУС'; }
  // the course page keeps the previewed student when the teacher goes back to the cabinet
  var pv = new URLSearchParams(location.search).get('previewStudentId');
  var home = document.getElementById('tabHome'); if (home && pv && home.tagName === 'A') home.href = 'dashboard.html?previewStudentId=' + encodeURIComponent(pv);
})();
