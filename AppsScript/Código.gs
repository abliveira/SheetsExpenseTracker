function doGet() {
  return HtmlService.createHtmlOutputFromFile('main');
}

function addRow(payload) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var sheet1 = ss.getSheetByName('Lista de Despesas');
  sheet1.appendRow([payload.data, payload.expense, payload.category, payload.cost, payload.paidBy, payload.percentPersonA, payload.percentPersonB, payload.personAPaid, payload.personBPaid]);
  
  var sheet2 = ss.getSheetByName('Historico de Adição');
  sheet2.appendRow([payload.expenseDate, payload.expense, payload.category, payload.cost, payload.paidBy, payload.percentPersonA, payload.percentPersonB, payload.personAPaid, payload.personBPaid]);
}
