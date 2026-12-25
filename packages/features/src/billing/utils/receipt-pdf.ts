import { jsPDF } from "jspdf";

export type Receipt = {
  orderNumber: number;
  date: Date;
  customer: string;
  service: string;
  table: number;
  paymentStatus: string;
  items: {
    name: string;
    quantity: number;
    unitPrice: number;
    extras: string[];
  }[];
};

const width = 80;
const inset = 6;
const right = width - inset;
const ink = "#25201B";
const muted = "#655B51";
const amber = "#D79555";
const pale = "#FAEDDF";
const money = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function downloadReceiptPdf(receipt: Receipt) {
  const measure = new jsPDF({ unit: "mm", format: [width, 100] });
  const date = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(receipt.date);

  measure.setFont("helvetica", "bold").setFontSize(9);
  const customer = measure.splitTextToSize(receipt.customer, right - 29) as string[];
  const rows = receipt.items.map((item) => {
    measure.setFont("helvetica", "bold").setFontSize(9);
    const name = measure.splitTextToSize(item.name, 43) as string[];
    measure.setFont("helvetica", "normal").setFontSize(8);
    const extras = item.extras.length
      ? (measure.splitTextToSize("Add-ons: " + item.extras.join(", "), 61) as string[])
      : [];
    return { ...item, name, extras };
  });
  const listHeight = rows.reduce(
    (height, row) => height + row.name.length * 4 + row.extras.length * 3.5 + 8,
    0,
  );
  const height =
    (receipt.table > 0 ? 107 : 101) + listHeight + Math.max(0, customer.length - 1) * 4;
  const pdf = new jsPDF({ unit: "mm", format: [width, height], orientation: "portrait" });
  pdf.setProperties({
    title: `Food Fusion | Receipt #${receipt.orderNumber}`,
    subject: "Food Fusion cashier order receipt",
  });

  pdf.setFillColor(pale).rect(0, 0, width, 33, "F");
  pdf.setFillColor(amber).rect(0, 0, width, 2, "F");
  pdf.setTextColor(ink).setFont("helvetica", "bold").setFontSize(21);
  pdf.text("FOOD FUSION", width / 2, 14, { align: "center" });
  pdf.setFont("helvetica", "normal").setFontSize(8.5).setTextColor(muted);
  pdf.text("ORDER RECEIPT", width / 2, 21, { align: "center", charSpace: 0.75 });
  pdf.setFont("helvetica", "bold").setFontSize(9).setTextColor(ink);
  pdf.text(`#${receipt.orderNumber}  /  ${receipt.service.toUpperCase()}`, width / 2, 28, {
    align: "center",
  });

  let y = 40;
  pdf.setFont("helvetica", "normal").setFontSize(8).setTextColor(muted);
  pdf.text("ISSUED", inset, y);
  pdf.text("GUEST", inset, y + 6);
  pdf.setFont("helvetica", "bold").setFontSize(9).setTextColor(ink);
  pdf.text(date, 29, y);
  customer.forEach((line, index) => pdf.text(line, 29, y + 6 + index * 4));
  y += 12 + Math.max(0, customer.length - 1) * 4;
  if (receipt.table > 0) {
    pdf.setFont("helvetica", "normal").setFontSize(8).setTextColor(muted);
    pdf.text("TABLE", inset, y);
    pdf.setFont("helvetica", "bold").setFontSize(9).setTextColor(ink);
    pdf.text(String(receipt.table), 29, y);
  } else {
    y -= 6;
  }

  y += 5;
  pdf.setFillColor(pale).roundedRect(inset, y, right - inset, 7, 1, 1, "F");
  pdf.setFont("helvetica", "bold").setFontSize(8);
  pdf.text("ITEM", inset + 2, y + 4.7);
  pdf.text("AMOUNT (INR)", right - 2, y + 4.7, { align: "right" });

  y += 12;
  let total = 0;
  for (const row of rows) {
    const amount = row.quantity * row.unitPrice;
    total += amount;
    pdf.setFont("helvetica", "bold").setFontSize(9).setTextColor(ink);
    row.name.forEach((line, index) => pdf.text(line, inset, y + index * 4));
    pdf.text(money.format(amount), right, y, { align: "right" });
    y += row.name.length * 4;
    pdf.setFont("helvetica", "normal").setFontSize(8).setTextColor(muted);
    pdf.text(`${row.quantity} x ${money.format(row.unitPrice)}`, inset, y);
    for (const line of row.extras) {
      y += 3.5;
      pdf.text(line, inset, y);
    }
    y += 4;
    pdf.setDrawColor("#D8CEC4").setLineWidth(0.2).setLineDashPattern([0.7, 1.2], 0);
    pdf.line(inset, y, right, y);
    y += 4;
  }

  pdf.setFillColor(pale).roundedRect(inset, y, right - inset, 11, 1.5, 1.5, "F");
  pdf.setFont("helvetica", "bold").setFontSize(10).setTextColor(ink);
  pdf.text("AMOUNT DUE", inset + 3, y + 7);
  pdf.text("INR " + money.format(total), right - 3, y + 7, { align: "right" });
  pdf.setFont("helvetica", "normal").setFontSize(8).setTextColor(muted);
  pdf.text(receipt.paymentStatus, width / 2, y + 17, { align: "center" });
  pdf.setFont("helvetica", "bold").setFontSize(9).setTextColor(ink);
  pdf.text("Thank you for dining with us!", width / 2, y + 23, { align: "center" });
  pdf.save(`Food-Fusion-Receipt-${receipt.orderNumber}.pdf`);
}
