document.querySelectorAll('[data-print]').forEach((button) => {
  button.addEventListener('click', () => {
    document.body.dataset.printing = button.dataset.print;
    window.print();
  });
});
window.addEventListener('afterprint', () => { delete document.body.dataset.printing; });
