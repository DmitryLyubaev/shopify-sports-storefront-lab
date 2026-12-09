function mountVariantPicker(picker) {
  const select = picker.querySelector('[data-variant-select]');

  if (!select || select.dataset.enhanced) return;

  const controls = picker.querySelector('[data-variant-controls]');
  const price = picker.querySelector('[data-variant-price]');
  const status = picker.querySelector('[data-variant-status]');
  const button = picker.querySelector('[data-add-to-cart]');

  function showSelectedVariant() {
    const variant = select.selectedOptions[0];
    const isAvailable = variant.dataset.available === 'true';

    price.textContent = variant.dataset.price;
    status.textContent = variant.dataset.status;
    button.disabled = !isAvailable;
    button.textContent = isAvailable ? picker.dataset.addLabel : picker.dataset.soldOutLabel;
  }

  select.addEventListener('change', () => {
    showSelectedVariant();

    const url = new URL(window.location.href);
    url.searchParams.set('variant', select.value);
    window.history.replaceState(window.history.state, '', url);
  });

  window.addEventListener('pageshow', showSelectedVariant);
  picker.closest('.shopify-section')?.addEventListener('shopify:section:unload', () => {
    window.removeEventListener('pageshow', showSelectedVariant);
  }, { once: true });
  showSelectedVariant();
  controls.hidden = false;
  select.dataset.enhanced = 'true';
}

document.querySelectorAll('[data-variant-picker]').forEach(mountVariantPicker);
document.addEventListener('shopify:section:load', (event) => {
  event.target.querySelectorAll('[data-variant-picker]').forEach(mountVariantPicker);
});
