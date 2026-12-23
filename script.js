const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navigation?.classList.toggle('open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
  });
});

// Allow a direct link to open a particular project.
function openLinkedProject() {
  const id = window.location.hash.slice(1);
  const project = document.getElementById(id);
  if (project instanceof HTMLDetailsElement) {
    project.open = true;
  }
}

window.addEventListener('hashchange', openLinkedProject);
openLinkedProject();
