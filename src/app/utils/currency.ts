const EUR_TO_TND_RATE = 3.4;

export const formatPriceTnd = (priceInEur: number) => {
  const priceInTnd = priceInEur * EUR_TO_TND_RATE;
  return `${priceInTnd.toFixed(2)} TND`;
};

