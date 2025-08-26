/* global calculateNet, recommendDiscount */

document.addEventListener('DOMContentLoaded', () => {
  const grossInput = document.getElementById('gross-price');
  const discountInput = document.getElementById('discount');
  const competitorInput = document.getElementById('competitor');
  const netOutput = document.getElementById('net');
  const recommendationOutput = document.getElementById('recommendation');

  document.getElementById('compute').addEventListener('click', () => {
    const gross = parseFloat(grossInput.value);
    const discount = parseFloat(discountInput.value) / 100;
    const competitor = parseFloat(competitorInput.value) / 100;

    const net = calculateNet(gross, discount);
    const rec = recommendDiscount(competitor);

    if (isNaN(net)) {
      netOutput.textContent = 'Please enter valid numbers.';
    } else {
      netOutput.textContent = `$${net.toFixed(2)}`;
    }

    if (isNaN(rec)) {
      recommendationOutput.textContent = '';
    } else {
      recommendationOutput.textContent = `${(rec * 100).toFixed(1)}%`;
    }
  });
});
