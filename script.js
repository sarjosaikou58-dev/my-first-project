document.addEventListener('form-wrapper-section form', () => {
    const contactForm = document.querySelector('.form-wrapper-section form');
    const inquirySelect = document.getElementById('inquiry');
    const guestsSelect = document.getElementById('guests');
    const dateInput = document.getElementById('date');

    if (!contactForm || !inquirySelect || !guestsSelect || !dateInput) {
        return;
    }
    const guestsGroup = guestsSelect.closest('.group-form');

    const dateGroup = dateInput.closest('.group-form');
    const updateReservationFields = () => {

        const isReservation = inquirySelect.value === 'reservation';
        guestsGroup.style.display = isReservation ? 'block' : 'none';
        dateGroup.style.display = isReservation ? 'block' : 'none';

        if (!isReservation) {
            guestsSelect.value = '';
            dateInput.value = '';
        }
    };
    const formMessage = document.getElementById('form-message');
    updateReservationFields();
    inquirySelect.addEventListener('change', updateReservationFields);

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('full-name').value.trim();
        const email = document.getElementById('email').value.trim();
        const inquiry = inquirySelect.value ? inquirySelect.options[inquirySelect.selectedIndex].text : 'General Inquiry';

        if (formMessage) {
            formMessage.textContent = `Thanks ${name || 'Guest'}! Your ${inquiry} request has been received. We will get back to you at ${email || 'your email'} soon.`;
            formMessage.classList.add('success');
        }
        contactForm.reset();
        updateReservationFields();
    });

}); 