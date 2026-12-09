
const enquiryEndpoint = 'https://formsubmit.co/ajax/sales@erpbiopeptides.com';

for (const form of document.querySelectorAll('form[data-enquiry]')) {
  const button = form.querySelector('[type="submit"]');
  const status = form.querySelector('[data-enquiry-status]');
  button.disabled = false;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    status.textContent = 'Sending your enquiry…';
    const payload = Object.fromEntries(new FormData(form));
    payload._subject = 'New website enquiry | ERP Bio Peptides';
    payload._template = 'table';
    payload._captcha = 'false';
    payload._url = location.origin + location.pathname;

    try {
      const response = await fetch(enquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000)
      });
      const result = await response.json();
      if (!response.ok || ![true, 'true'].includes(result.success)
          || /activat|confirm your (?:form|email)|not been verified/i.test(String(result.message))) {
        throw new Error('Submission not accepted');
      }
      status.textContent = 'Thank you. Your enquiry has been submitted.';
      for (const field of form.querySelectorAll('input:not([type="hidden"]), textarea')) field.value = '';
    } catch {
      status.textContent = 'We could not confirm submission. Please try again, or contact us on WhatsApp.';
    } finally {
      button.disabled = false;
    }
  });
}
