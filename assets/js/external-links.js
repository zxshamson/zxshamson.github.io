// Apply to every page, including links written in Markdown and publication data.
(function () {
  function openExternalLinksInNewTabs() {
    document.querySelectorAll('a[href]').forEach(function (link) {
      let url;
      try {
        url = new URL(link.getAttribute('href'), document.baseURI);
      } catch (_) {
        return;
      }
      if ((url.protocol === 'https:' || url.protocol === 'http:') && url.origin !== window.location.origin) {
        link.setAttribute('target', '_blank');
        link.relList.add('noopener', 'noreferrer');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', openExternalLinksInNewTabs);
  } else {
    openExternalLinksInNewTabs();
  }
})();
