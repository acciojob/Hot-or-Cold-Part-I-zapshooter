//your code here
const secret = Math.floor(Math.random() * 100) + 1;
let previousDiff = null;

function makeGuess() {
  const input = document.getElementById('guess');
  const response = document.getElementById('response');
  const guessed = parseInt(input.value);

  if (isNaN(guessed)) {
    response.textContent = 'Please enter a valid number';
    return;
  }

  if (guessed === secret) {
    response.textContent = 'You got it!';
    return;
  }

  const currentDiff = Math.abs(guessed - secret);
  const direction = guessed < secret ? 'guess higher' : 'guess lower';

  if (previousDiff === null) {
    response.textContent = direction;
  } else {
    if (currentDiff < previousDiff) {
      response.textContent = 'Getting hotter, ' + direction;
    } else {
      response.textContent = 'Getting colder, ' + direction;
    }
  }

  previousDiff = currentDiff;
  input.value = '';
}
