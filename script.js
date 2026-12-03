const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const closeButton = lightbox.querySelector('.lightbox-close');
let lastTrigger;

document.querySelectorAll('.photo').forEach(button => {
  button.addEventListener('click', () => {
    lastTrigger = button;
    lightboxImage.src = button.dataset.full;
    lightboxImage.alt = button.dataset.alt;
    lightbox.showModal();
    closeButton.focus();
  });
});

function closeLightbox() {
  lightbox.close();
  lightboxImage.removeAttribute('src');
  lastTrigger?.focus();
}

closeButton.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox();
});
lightbox.addEventListener('close', () => {
  lightboxImage.removeAttribute('src');
  lastTrigger?.focus();
});
document.querySelector('#year').textContent = new Date().getFullYear();
