export const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-UG").format(amount);