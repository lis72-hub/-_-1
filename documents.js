for (const modal of document.querySelectorAll('dialog')) {
  let startedOutside = false;
  function outside(event) {
    if (event.target !== modal) return false;
    const { left, right, top, bottom } = modal.getBoundingClientRect();
    return event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom;
  }
  modal.addEventListener('pointerdown', (event) => { startedOutside = outside(event); });
  modal.addEventListener('click', (event) => {
    if (startedOutside && outside(event)) modal.close();
    startedOutside = false;
  });
}

const documentViewer = document.getElementById('document-dialog');
if (typeof documentViewer.showModal === 'function') {
  const title = document.getElementById('document-title');
  const image = documentViewer.querySelector('img');
  for (const link of document.querySelectorAll('.documents-grid a')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = link.textContent.trim();
      image.src = link.href;
      image.alt = link.getAttribute('href') === 'document-placeholder.svg' ? 'Место для скана. Не является документом.' : title.textContent;
      documentViewer.showModal();
    });
  }
}
