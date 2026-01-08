const difficultyEasyBtnEl = document.getElementById('difficulty-easy');
const difficultyMediumBtnEl = document.getElementById('difficulty-medium');
const difficultyHardBtnEl = document.getElementById('difficulty-hard');

const startTestBtnEl = document.getElementById('start-test');
const startTestContainerEl = document.querySelector('.start-test-container');

const resetContainerEl = document.querySelector('.reset-container');

startTestBtnEl.addEventListener('click', () => {

  if(startTestContainerEl.style.display !== 'none') {
    startTestContainerEl.style.display = 'none';
  }

  if(resetContainerEl.style.display !== 'flex') {
    resetContainerEl.style.display = 'flex';
  }

});

