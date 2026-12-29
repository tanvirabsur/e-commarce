export const GOOGLE_APPS_SCRIPT_TEMPLATE = `function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var headers = [
    "Date (BDT)", "Order #", "Status", "Customer Name", "Phone",
    "District", "Shipping Zone", "Address", "Payment", "bKash TrxID",
    "Qty", "Products", "SKUs", "Product URLs", "Product Images",
    "Subtotal", "Bundle Discount", "bKash Discount", "Shipping", "Total (Tk)",
    "Gift/Customer Note", "Courier", "Tracking #", "Admin Note", "Dashboard Link"
  ];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  }
  var d = JSON.parse(e.postData.contents);
  sheet.appendRow([
    d.date || "", d.orderNumber || "", d.status || "", d.customerName || "", d.customerPhone || "",
    d.district || "", d.shippingZone || "", d.deliveryAddress || "", d.paymentMethod || "", d.bkashTrxId || "",
    d.itemCount || 0, d.itemsSummary || "", d.productSkus || "", d.productUrls || "", d.productImages || "",
    d.subtotal || 0, d.bundleDiscount || 0, d.bkashDiscount || 0, d.shippingCharge || 0, d.total || 0,
    d.notes || "", d.courierProvider || "", d.trackingNumber || "", d.adminNote || "", d.adminDashboardUrl || ""
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}`;
