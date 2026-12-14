// The shortcut is only for the drill with disabled fields.
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.repeat || event.isComposing || event.defaultPrevented ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target !== document.body || document.querySelector('input:enabled')) return;

  event.preventDefault();
  document.querySelector('.primary').click();
});
