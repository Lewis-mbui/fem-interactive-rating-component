let selected = false;
const container = document.querySelector('.js-container');
const submitBtn = document.querySelector('.js-submit-button');
const ratingValue = document.querySelector('.js-rating-value');
const selectedRating = document.querySelector('.selected-rating');

document.querySelectorAll('.js-rating')
  .forEach((rating) => {
    rating.addEventListener('click', () => {
    if (document.querySelector('.clicked')) {
      document.querySelector('.clicked').classList.remove('clicked');
    }
      rating.classList.toggle('clicked');
      selected = rating.innerText.trim();
    });
  });

submitBtn.addEventListener('click', () => {
  if (selected) {
    container.classList.add('submitted');
    selectedRating.innerText = `You selected ${selected} out of 5`;
  } else return;
});