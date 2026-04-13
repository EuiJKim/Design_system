// Language detection & persistence
(function () {
  'use strict';

  const STORAGE_KEY = 'ds-lang';

  // Theme toggle
  window.toggleTheme = function () {
    document.documentElement.classList.toggle('light');
    localStorage.setItem('ds-theme',
      document.documentElement.classList.contains('light') ? 'light' : 'dark'
    );
  };

  // Restore theme
  if (localStorage.getItem('ds-theme') === 'light') {
    document.documentElement.classList.add('light');
  }

  // Language detection (only used on splash page)
  window.detectAndRedirect = function () {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      window.location.href = './' + saved + '/';
      return;
    }
    var lang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    if (lang.startsWith('ko')) {
      window.location.href = './ko/';
    } else {
      window.location.href = './en/';
    }
  };

  // Save language preference
  window.saveLang = function (lang) {
    localStorage.setItem(STORAGE_KEY, lang);
  };
})();
