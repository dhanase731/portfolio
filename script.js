const moodButtons = document.querySelectorAll('[data-set-mood]');

moodButtons.forEach((button) => {
  button.addEventListener('click', () => {
    document.documentElement.dataset.mood = button.dataset.setMood;
    moodButtons.forEach((option) => {
      option.setAttribute('aria-pressed', String(option === button));
    });
  });
});
