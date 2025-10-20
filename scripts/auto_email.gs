function afterFormSubmit(e) {
  const info = e.namedValues;

  const pdfFile = createPDF(info);

  const course = info["Corso"][0];
  const participantName = info["Nome e Cognome"][0];
  const email = info["Email"][0];

  const subject = "Modulo informativo - " + course;
  const body = "Buongiorno " + participantName + ",<br>In allegato trova il modulo informativo per il corso <b>" + course + "</b>.<br><br>Si prega di stampare, firmare e rinviare via email al mittente.<br><br>Grazie.";

  sendEmail(email, subject, body, pdfFile);
}

function sendEmail(email, subject, body, pdfFile) {
  GmailApp.sendEmail(email, subject, "", {
    attachments: [pdfFile],
    name: 'Modulo Informativo',
    from: "info@example.com",
    replyTo: "info@example.com",
    htmlBody: body
  });
}

function createPDF(info) {
  const pdfFolder = DriveApp.getFolderById("ID_FOLDER_PDF");
  const tempFolder = DriveApp.getFolderById("ID_FOLDER_TEMP");
  const templateDoc = DriveApp.getFileById("ID_TEMPLATE_DOC");

  const newTempFile = templateDoc.makeCopy(tempFolder);
  const openDoc = DocumentApp.openById(newTempFile.getId());
  const body = openDoc.getBody();

  body.replaceText("{Corso}", info["Corso"][0]);
  body.replaceText("{Nome e Cognome}", info["Nome e Cognome"][0]);
  body.replaceText("{Email}", info["Email"][0]);

  openDoc.saveAndClose();

  const blobPDF = newTempFile.getAs(MimeType.PDF);
  const pdfFile = pdfFolder.createFile(blobPDF)
    .setName(info["Nome e Cognome"][0] + "-" + info["Corso"][0] + ".pdf");

  newTempFile.setTrashed(true);
  return pdfFile;
}

