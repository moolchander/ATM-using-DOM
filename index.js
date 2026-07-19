var currentBalance = 5000;
var correctPin = '1234';

function showSection(sectionId) {
  var sections = [
    'welcomeSection',
    'menuSection',
    'depositSection',
    'withdrawSection',
    'balanceSection'
  ];

  for (var i = 0; i < sections.length; i++) {
    var section = document.getElementById(sections[i]);
    if (section) {
      section.style.display = sections[i] === sectionId ? 'block' : 'none';
    }
  }

  clearMessages();

  if (sectionId === 'balanceSection') {
    updateBalanceDisplay();
  }
}

function clearMessages() {
  document.getElementById('pinError').innerHTML = '';
  document.getElementById('depositMessage').innerHTML = '';
  document.getElementById('withdrawMessage').innerHTML = '';
}

function updateBalanceDisplay() {
  document.getElementById('balanceValue').innerHTML = 'Rs. ' + currentBalance;
}

function loginATM() {
  var pinInput = document.getElementById('pinInput').value.trim();
  var pinError = document.getElementById('pinError');

  pinError.innerHTML = '';

  if (pinInput === '') {
    pinError.innerHTML = 'Please enter your PIN.';
    return;
  }

  if (pinInput !== correctPin) {
    pinError.innerHTML = 'Invalid PIN. Please try again.';
    return;
  }

  pinError.innerHTML = '';
  showSection('menuSection');
}

function depositAmount() {
  var depositInput = document.getElementById('depositInput').value.trim();
  var depositMessage = document.getElementById('depositMessage');
  var amount = Number(depositInput);

  depositMessage.innerHTML = '';
  depositMessage.className = 'message';

  if (depositInput === '') {
    depositMessage.innerHTML = 'Please enter a deposit amount.';
    depositMessage.className = 'message error-message';
    return;
  }

  if (isNaN(amount)) {
    depositMessage.innerHTML = 'Please enter a valid number.';
    depositMessage.className = 'message error-message';
    return;
  }

  if (amount <= 0) {
    depositMessage.innerHTML = 'Amount must be greater than zero.';
    depositMessage.className = 'message error-message';
    return;
  }

  currentBalance = currentBalance + amount;
  depositMessage.innerHTML = 'Deposit completed successfully.';
  depositMessage.className = 'message success-message';
  document.getElementById('depositInput').value = '';
}

function withdrawAmount() {
  var withdrawInput = document.getElementById('withdrawInput').value.trim();
  var withdrawMessage = document.getElementById('withdrawMessage');
  var amount = Number(withdrawInput);

  withdrawMessage.innerHTML = '';
  withdrawMessage.className = 'message';

  if (withdrawInput === '') {
    withdrawMessage.innerHTML = 'Please enter a withdrawal amount.';
    withdrawMessage.className = 'message error-message';
    return;
  }

  if (isNaN(amount)) {
    withdrawMessage.innerHTML = 'Please enter a valid number.';
    withdrawMessage.className = 'message error-message';
    return;
  }

  if (amount <= 0) {
    withdrawMessage.innerHTML = 'Amount must be greater than zero.';
    withdrawMessage.className = 'message error-message';
    return;
  }

  if (amount > currentBalance) {
    withdrawMessage.innerHTML = 'Insufficient balance.';
    withdrawMessage.className = 'message error-message';
    return;
  }

  currentBalance = currentBalance - amount;
  withdrawMessage.innerHTML = 'Withdrawal completed successfully.';
  withdrawMessage.className = 'message success-message';
  document.getElementById('withdrawInput').value = '';
}

function logoutATM() {
  document.getElementById('pinInput').value = '';
  document.getElementById('depositInput').value = '';
  document.getElementById('withdrawInput').value = '';
  clearMessages();
  showSection('welcomeSection');
}

showSection('welcomeSection');
