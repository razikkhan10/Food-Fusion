// Formats menu and order amounts using Indian number grouping.
export const rupees = (value: number) => "₹ " + value.toLocaleString("en-IN");
