document.addEventListener('DOMContentLoaded', () => {
    const serviceType = document.getElementById('serviceType');
    const flightDetails = document.getElementById('flightDetails');
    const pickupDate = document.getElementById('pickupDate');
    const bookingForm = document.getElementById('bookingForm');
    const quoteForm = document.getElementById('quoteForm');

    // Flight details toggle
    if (serviceType && flightDetails) {
        serviceType.addEventListener('change', () => {
            const airportServices = ['airport-pickup', 'airport-dropoff'];
            flightDetails.style.display = airportServices.includes(serviceType.value) ? 'block' : 'none';
        });
    }

    // Min date = today
    if (pickupDate) {
        pickupDate.setAttribute('min', new Date().toISOString().split('T')[0]);
    }

    // Phone formatting
    document.querySelectorAll('input[type="tel"]').forEach(input => {
        input.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, '');
            if (v.length > 10) v = v.substring(0, 11);
            if (v.length >= 7) {
                e.target.value = `(${v.substring(0,3)}) ${v.substring(3,6)}-${v.substring(6)}`;
            } else if (v.length >= 4) {
                e.target.value = `(${v.substring(0,3)}) ${v.substring(3)}`;
            } else if (v.length > 0) {
                e.target.value = `(${v}`;
            }
        });
    });

    // Success message helper
    function showSuccess(form, title, msg) {
        const parent = form.parentElement;
        form.style.display = 'none';
        const div = document.createElement('div');
        div.className = 'form-success';
        div.innerHTML = `
            <div class="form-success__check">
                <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h3>${title}</h3>
            <p>${msg}</p>`;
        parent.appendChild(div);
        setTimeout(() => {
            div.remove();
            form.style.display = '';
            form.reset();
            if (flightDetails) flightDetails.style.display = 'none';
        }, 8000);
    }

    // Booking form submit
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // TODO: Connect to EmailJS or backend
            showSuccess(
                e.target,
                'Booking Request Received',
                'Our team will confirm your reservation and send pricing within 1 hour.'
            );
        });
    }

    // Quote form submit
    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // TODO: Connect to EmailJS or backend
            showSuccess(
                e.target,
                'Quote Request Sent',
                "We'll prepare a custom quote for you within 24 hours."
            );
        });
    }
});
