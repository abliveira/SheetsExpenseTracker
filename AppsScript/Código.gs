function doGet() {
  return HtmlService.createHtmlOutputFromFile('main');
}

function addRow(payload) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var folha1 = ss.getSheetByName('Lista de Expenses');
  folha1.appendRow([payload.data, payload.expense, payload.category, payload.cost, payload.paidBy, payload.percentPersonA, payload.percentPersonB, payload.personAPaid, payload.personBPaid]);
  
  var folha2 = ss.getSheetByName('Historico de Adição');
  folha2.appendRow([payload.data, payload.expense, payload.category, payload.cost, payload.paidBy, payload.percentPersonA, payload.percentPersonB, payload.personAPaid, payload.personBPaid]);
}
