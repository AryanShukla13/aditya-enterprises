/* Google Apps Script: saves every website enquiry as a row in this Google Sheet.
   Setup: see docs/LEADS.md */
function doPost(e) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) {}
  var c = d.customer || {};
  if (sh.getLastRow() === 0) sh.appendRow(['Time', 'Reference', 'Name', 'Phone', 'Email', 'Company', 'City', 'Products', 'Requirements', 'Message']);
  var items = (d.items || []).map(function (i) { return i.product + (i.model ? ' (' + i.model + ')' : '') + ' x ' + i.quantity; }).join('; ');
  sh.appendRow([d.createdAt, d.ref, c.name, c.phone, c.email, c.company, c.city, items, d.requirements, d.message]);
  MailApp.sendEmail({ to: "adityabansal2910@gmail.com", subject: "New quote enquiry " + d.ref + " from " + (c.name || ""), body: d.text || JSON.stringify(d, null, 2) });
  return ContentService.createTextOutput('ok');
}

/* Run this once from the editor (select "authorize" in the function menu, click Run) to grant permissions. */
function authorize() {
  SpreadsheetApp.getActiveSpreadsheet().getName();
  MailApp.sendEmail("adityabansal2910@gmail.com", "Aditya Enterprises: lead alerts are on", "This test email confirms the script can send you enquiry alerts.");
}
