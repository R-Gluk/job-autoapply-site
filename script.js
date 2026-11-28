(() => {
  const button = document.querySelector('.menu-button');
  const navigation = document.querySelector('#mobile-navigation');
  if (button && navigation) {
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open));
      navigation.hidden = open;
    });
    navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navigation.hidden = true;
      button.setAttribute('aria-expanded', 'false');
    }));
  }
  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
