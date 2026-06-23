// Soo qabashada walxaha foomka iyo liiska
const recommendationForm = document.getElementById('recommendation-form');
const recommendationsList = document.getElementById('recommendations-list');

// Marka foomka la submit-gareeyo
recommendationForm.addEventListener('submit', function(event) {
  event.preventDefault(); // Ka jooji inuu boga refresh gareeyo

  // Soo qaad qoraalka la geliyay foomka
  const clientName = document.getElementById('rec-name').value;
  const clientMessage = document.getElementById('rec-message').value;

  // Abuur curiye cusub (blockquote) si loogu daro liiska
  const newQuote = document.createElement('blockquote');
  newQuote.innerHTML = `"${clientMessage}" <cite>- ${clientName}</cite>`;

  // Ku dar liiska hadda jira hoostiisa
  recommendationsList.appendChild(newQuote);

  // TASK 3 CRITICAL REQUIREMENT: Kici fariinta guusha (showPopup) kaliya hadda
  showPopup(true);

  // Nadiifi foomka maran
  recommendationForm.reset();
});

// Shaqada maamusha muujinta popup-ka
function showPopup(show) {
  const popup = document.getElementById('popup-message');
  if (show) {
    popup.classList.add('visible');
  } else {
    popup.classList.remove('visible');
  }
}