function doGet() {
  return HtmlService.createHtmlOutputFromFile('main');
}

function addRow(payload) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var folha = ss.getActiveSheet();
  folha.appendRow([payload.data, payload.expense, payload.category, payload.cost, payload.paidBy, payload.percentPersonA, payload.percentPersonB, payload.personAPaid, payload.personBPaid]);
}