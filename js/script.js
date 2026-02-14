const dashboardScreen = document.getElementById('dashboardScreen');
const sendScreen = document.getElementById('sendScreen');

const goToSendBtn = document.getElementById('goToSend');
const backToHomeBtn = document.getElementById('backToHome');
const receiveBtn = document.getElementById('receiveBtn');

const openConnectBtn = document.getElementById('openConnect');
const connectModal = document.getElementById('connectModal');
const confirmModal = document.getElementById('confirmModal');

const recipientInput = document.getElementById('recipient');
const amountInput = document.getElementById('amount');
const confirmSendBtn = document.getElementById('confirmSend');

const summaryFrom = document.getElementById('summaryFrom');
const summaryTo = document.getElementById('summaryTo');
const summaryAmount = document.getElementById('summaryAmount');
const summaryGas = document.getElementById('summaryGas');

function showScreen(screen) {
  dashboardScreen.classList.remove('active');
  sendScreen.classList.remove('active');
  screen.classList.add('active');
}

function toggleModal(modal, shouldShow) {
  modal.classList.toggle('hidden', !shouldShow);
}

goToSendBtn.addEventListener('click', () => showScreen(sendScreen));
backToHomeBtn.addEventListener('click', () => showScreen(dashboardScreen));

openConnectBtn.addEventListener('click', () => toggleModal(connectModal, true));
receiveBtn.addEventListener('click', () => toggleModal(connectModal, true));

confirmSendBtn.addEventListener('click', () => {
  const recipient = recipientInput.value.trim() || 'Not provided';
  const amount = amountInput.value ? `${amountInput.value} ETH` : 'Not provided';

  summaryFrom.textContent = document.getElementById('walletAddress').textContent;
  summaryTo.textContent = recipient;
  summaryAmount.textContent = amount;
  summaryGas.textContent = document.getElementById('gasFee').textContent.split(' ')[0] + ' ETH';

  toggleModal(confirmModal, true);
});

document.querySelectorAll('.close-modal').forEach((button) => {
  button.addEventListener('click', () => {
    toggleModal(connectModal, false);
    toggleModal(confirmModal, false);
  });
});

window.addEventListener('click', (event) => {
  if (event.target === connectModal) {
    toggleModal(connectModal, false);
  }

  if (event.target === confirmModal) {
    toggleModal(confirmModal, false);
  }
});
