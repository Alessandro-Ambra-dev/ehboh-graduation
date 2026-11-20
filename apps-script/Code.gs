/**
 * Receives the RSVPs from the site and writes them in the "Conferme" sheet.
 * Setup instructions: apps-script/README.md
 */

const SHEET_NAME = 'Conferme';
const HEADERS = ['Data', 'Nome', 'Presenza', 'Persone', 'Allergie / intolleranze', 'Messaggio'];
const LIMITS = { nome: 80, allergie: 200, messaggio: 500 };

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Honeypot field: real guests never see it, bots fill it in.
  if (p.website) return json_({ ok: true });

  const nome = clean_(p.nome, LIMITS.nome);
  const presenza = p.presenza === 'si' ? 'Sì' : p.presenza === 'no' ? 'No' : '';
  if (nome.length < 2 || !presenza) return json_({ ok: false, error: 'Dati mancanti' });

  const persone = presenza === 'Sì' ? Math.min(Math.max(parseInt(p.persone, 10) || 1, 1), 10) : 0;

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet_().appendRow([
      new Date(),
      nome,
      presenza,
      persone,
      clean_(p.allergie, LIMITS.allergie),
      clean_(p.messaggio, LIMITS.messaggio),
    ]);
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

function doGet() {
  return ContentService.createTextOutput('Il modulo di conferma è attivo ✨');
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#F3D3C3');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Trims, caps the length and neutralises values that Sheets would run as formulas.
function clean_(value, max) {
  const s = String(value || '').trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
