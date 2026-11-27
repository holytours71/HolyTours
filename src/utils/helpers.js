export const money = (n) => "₹" + n.toLocaleString("en-IN");
export const today = () => new Date().toISOString().slice(0, 10);
export const go = (id) => document.getElementById(id)?.scrollIntoView();
