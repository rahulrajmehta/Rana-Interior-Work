/**
 * RANA INTERIOR WORK — Consultation Lead Form Handler
 */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('consultation-form');
  const successModal = document.getElementById('form-success-modal');
  const modalClose = document.getElementById('modal-close-btn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('client-name')?.value || '';
    const phone = document.getElementById('client-phone')?.value || '';
    const projectType = document.getElementById('client-project-type')?.value || 'Residential Interior';
    const location = document.getElementById('client-location')?.value || 'Ranchi';
    const area = document.getElementById('client-area')?.value || 'Not specified';
    const message = document.getElementById('client-message')?.value || '';

    // Create WhatsApp message
    const waMessage = `*New Interior Consultation Request*\n\n` +
      `👤 *Name:* ${name}\n` +
      `📞 *Phone:* ${phone}\n` +
      `🏡 *Project Type:* ${projectType}\n` +
      `📍 *Location:* ${location}\n` +
      `📐 *Space Size:* ${area}\n` +
      `💬 *Details:* ${message || 'Looking to discuss space planning & interior design.'}\n\n` +
      `_Sent via Rana Interior Work Studio Website_`;

    const waUrl = `https://wa.me/919835354485?text=${encodeURIComponent(waMessage)}`;

    // Show custom modal
    if (successModal) {
      const waLinkBtn = document.getElementById('modal-whatsapp-redirect');
      if (waLinkBtn) waLinkBtn.href = waUrl;
      
      successModal.classList.remove('hidden');
      successModal.classList.add('flex');
    } else {
      // Fallback direct WhatsApp redirect
      window.open(waUrl, '_blank');
    }

    form.reset();
  });

  if (modalClose && successModal) {
    modalClose.addEventListener('click', () => {
      successModal.classList.add('hidden');
      successModal.classList.remove('flex');
    });
  }
});
