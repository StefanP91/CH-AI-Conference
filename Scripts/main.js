// COUNTER
(function() {
    const targetDate = new Date('2025-10-13T00:00:00');
    const today = new Date();
    const diffTime = targetDate - today;
    const daysLeft = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
    const counterEl = document.querySelector('.counter-days');
    if (counterEl) {
        counterEl.textContent = daysLeft;
    }
})();