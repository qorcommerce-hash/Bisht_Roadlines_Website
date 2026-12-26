// BRL (Bisht Roadlines) shipment tracking. Paste into the Google Sheet: Extensions > Apps Script.
const TAB = 'BRL Shipment Tracking';
const HEAD = ['LR_Number', 'Phone_Last4', 'Customer_Name', 'Origin', 'Destination', 'Mode', 'Vehicle_AWB', 'Current_Status', 'Expected_Delivery'];

// Run once. Creates the tab if missing and formats it. Existing rows are kept.
function setup() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName(TAB) || ss.insertSheet(TAB);
  sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#12306b').setFontColor('#ffffff');
  sh.setFrozenRows(1);
  sh.getRange('A2:B2000').setNumberFormat('@');
  sh.getRange('I2:I2000').setNumberFormat('dd-mmm-yyyy')
    .setDataValidation(SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).build());
  const list = (cells, items) => sh.getRange(cells).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(items, true).setAllowInvalid(true).build());
  list('F2:F2000', ['FTL', 'PTL', 'Air', 'Rail', 'Packers & Movers', 'Car / Bike']);
  list('H2:H2000', ['Booked', 'Picked up', 'Dispatched from Dehradun Hub', 'In Transit', 'Out for delivery', 'Delivered', 'Delayed']);
  sh.setColumnWidths(1, HEAD.length, 160);
}

function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

const clean = (v) => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
// "Ravi Sharma" shows as "R*** S***". Names already masked stay masked.
const mask = (v) => String(v || '').trim().split(/\s+/).filter(String).map((w) => w.charAt(0) + '***').join(' ');

// The website calls this. A shipment is returned only when both values match.
function doGet(e) {
  const id = clean(e && e.parameter.id);
  const last4 = String((e && e.parameter.phone) || '').replace(/\D/g, '');
  if (!id || id.length > 30 || last4.length !== 4) return reply({ found: false });
  const cache = CacheService.getScriptCache();
  const key = 'fail_' + id;
  const fails = Number(cache.get(key) || 0);
  if (fails >= 8) return reply({ found: false, locked: true });
  const sh = SpreadsheetApp.getActive().getSheetByName(TAB);
  const rows = sh.getDataRange().getDisplayValues();
  const col = {};
  rows[0].forEach((h, i) => { col[h.trim()] = i; });
  for (let i = rows.length - 1; i > 0; i--) {
    const get = (h) => String(rows[i][col[h]] || '').trim();
    const phone = get('Phone_Last4').replace(/\D/g, '');
    if (clean(get('LR_Number')) === id && phone && ('000' + phone).slice(-4) === last4) {
      return reply({ found: true, id: get('LR_Number'), name: mask(get('Customer_Name')), from: get('Origin'), to: get('Destination'), service: get('Mode'), vehicle: get('Vehicle_AWB'), status: get('Current_Status'), eta: get('Expected_Delivery') });
    }
  }
  cache.put(key, String(fails + 1), 3600);
  return reply({ found: false });
}
