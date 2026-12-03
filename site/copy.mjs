/* global document, navigator */
const button = document.querySelector('#copy');
const status = document.querySelector('#copy-status');

if (navigator.clipboard?.writeText) {
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector('#commands').textContent);
      status.textContent = 'Commands copied.';
    } catch {
      status.textContent = 'Select the commands to copy them manually.';
    }
  });
}
