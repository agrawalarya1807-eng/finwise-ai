/**
 * Formats a number into Indian Currency (INR) representation: e.g. ₹1,80,000 or ₹80,000
 */
export function formatINR(val, includeSymbol = true) {
  if (val === null || val === undefined || isNaN(val)) {
    return includeSymbol ? "₹0" : "0";
  }
  
  const num = Math.round(Number(val));
  const isNegative = num < 0;
  const absNum = Math.abs(num);
  
  // Format with Indian Rupee numbering system
  const formatted = absNum.toLocaleString('en-IN');
  const sign = isNegative ? "-" : "";
  
  return includeSymbol ? `${sign}₹${formatted}` : `${sign}${formatted}`;
}

/**
 * Compact Indian formatting for chart axes or summary badges (e.g. ₹1.8L or ₹80K)
 */
export function formatCompactINR(val) {
  if (val === null || val === undefined || isNaN(val)) return "₹0";
  const num = Number(val);
  const isNegative = num < 0;
  const absVal = Math.abs(num);

  let formatted = "";
  if (absVal >= 10000000) {
    formatted = `${(absVal / 10000000).toFixed(1)}Cr`;
  } else if (absVal >= 100000) {
    formatted = `${(absVal / 100000).toFixed(1)}L`;
  } else if (absVal >= 1000) {
    formatted = `${(absVal / 1000).toFixed(0)}k`;
  } else {
    formatted = absVal.toString();
  }

  return `${isNegative ? "-" : ""}₹${formatted}`;
}

/**
 * Formats a percentage value (e.g. 10.5%)
 */
export function formatPercent(val, decimals = 1) {
  if (val === null || val === undefined || isNaN(val)) return "0%";
  return `${Number(val).toFixed(decimals)}%`;
}

/**
 * Formats a month count (e.g. 9 months, 1.5 months)
 */
export function formatMonths(val) {
  if (val === null || val === undefined || isNaN(val)) return "0 months";
  const num = Number(val);
  if (num === 1) return "1 month";
  if (Number.isInteger(num)) return `${num} months`;
  return `${num.toFixed(1)} months`;
}
