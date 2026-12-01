export const calculatePriceWithGST = (basePrice, gstPercent = 0) => {
  const safeBasePrice = Number(basePrice ?? 0);
  const safeGstPercent = Number(gstPercent ?? 0);

  if (!Number.isFinite(safeBasePrice) || !Number.isFinite(safeGstPercent)) {
    return 0;
  }

  if (safeBasePrice < 0 || safeGstPercent < 0) {
    return 0;
  }

  return safeBasePrice + (safeBasePrice * safeGstPercent) / 100;
};

export const formatCurrencyINR = (value, maxFractionDigits = 2) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  }).format(Number(value ?? 0));

export const getProductDisplayPrice = (product) => {
  const basePrice = Number(product?.price_without_gst ?? product?.price ?? 0);
  const gstPercent = Number(product?.gst_percentage ?? 0);
  const finalPrice = calculatePriceWithGST(basePrice, gstPercent);

  return {
    basePrice: Number.isFinite(basePrice) && basePrice >= 0 ? basePrice : 0,
    gstPercent: Number.isFinite(gstPercent) && gstPercent >= 0 ? gstPercent : 0,
    finalPrice: Number.isFinite(finalPrice) && finalPrice >= 0 ? finalPrice : 0,
  };
};

export const getProductPriceLabel = (product) => {
  const { basePrice, gstPercent } = getProductDisplayPrice(product);
  const baseValue = formatCurrencyINR(basePrice, 0);

  if (gstPercent > 0) {
    return `${baseValue} + ${gstPercent}% GST`;
  }

  return baseValue;
};
