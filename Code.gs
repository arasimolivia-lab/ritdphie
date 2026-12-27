// Chapter website editor. Setup steps are in SETUP.txt.
var PASSCODE = 'change-me'; // choose a long passcode before deploying

function doGet(e) {
  if (e.parameter.edit) return HtmlService.createHtmlOutputFromFile('Form')
    .setTitle('Update the chapter website').addMetaTag('viewport', 'width=device-width,initial-scale=1');
  return ContentService.createTextOutput(JSON.stringify(read())).setMimeType(ContentService.MimeType.JSON);
}

function read() {
  var s = PropertiesService.getScriptProperties().getProperty('data');
  return s ? JSON.parse(s) : { dues: {}, photos: {}, events: [] };
}

function save(pass, change) {
  var cache = CacheService.getScriptCache(), fails = Number(cache.get('fails') || 0);
  if (PASSCODE === 'change-me') throw new Error('Set a passcode in Code.gs first.');
  if (fails >= 10) throw new Error('Too many wrong passcodes. Try again in 15 minutes.');
  if (pass !== PASSCODE) { cache.put('fails', String(fails + 1), 900); throw new Error('Wrong passcode.'); }
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = read();
    for (var k in change.dues || {}) if (change.dues[k]) d.dues[k] = String(change.dues[k]).slice(0, 40);
    if (change.photo) {
      var p = change.photo;
      var blob = Utilities.newBlob(Utilities.base64Decode(p.base64), 'image/jpeg', p.slot + '.jpg');
      var file = DriveApp.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      d.photos[p.slot] = 'https://drive.google.com/thumbnail?id=' + file.getId() + '&sz=w1600';
    }
    if (change.restore) delete d.photos[change.restore];
    if (change.event) d.events.push(change.event);
    if (change.remove !== undefined) d.events = d.events.filter(function (x) { return x.date + ' ' + x.title !== change.remove; });
    PropertiesService.getScriptProperties().setProperty('data', JSON.stringify(d));
    return d;
  } finally {
    lock.releaseLock();
  }
}
