// Simple gross-to-net calculator and game theory discount recommendation.

function calculateNet(grossPrice, discount) {
  const safeGross = Number(grossPrice);
  const safeDiscount = Number(discount);
  if (isNaN(safeGross) || isNaN(safeDiscount)) {
    return NaN;
  }
  return safeGross * (1 - safeDiscount);
}

// A naive best-response: match competitor discount and add 5 percentage points
// to capture additional market share.
function recommendDiscount(competitorDiscount) {
  const comp = Number(competitorDiscount);
  if (isNaN(comp)) {
    return NaN;
  }
  const recommended = comp + 0.05;
  return Math.min(Math.max(recommended, 0), 1);
}

// Export for Node.js testing.
if (typeof module !== 'undefined') {
  module.exports = { calculateNet, recommendDiscount };
}
