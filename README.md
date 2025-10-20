# Auto Email PDF da Google Form / Auto Email PDF from Google Form

## 🇮🇹 Descrizione
Questo progetto consente di inviare automaticamente un'email con allegato un PDF generato da un modello Google Docs ogni volta che un modulo Google Form viene compilato. È completamente anonimo e può essere adattato a qualsiasi scenario.

---

## 🇮🇹 Requisiti
- Google Form con campi come Nome, Cognome, Email, Corso  
- Google Sheet collegato al Form  
- Google Docs come modello (.docx) con segnaposti {Nome}, {Cognome}, {Corso}  
- Cartelle Google Drive per salvare PDF e copie temporanee  
- Account Gmail (opzionale: alias verificato per mittente diverso)  

---

## 🇮🇹 Come usare

### 1. Creare il Google Form
- Vai su [Google Forms](https://forms.google.com) e crea un nuovo modulo.  
- Aggiungi i campi necessari: "Nome", "Cognome", "Email", "Corso".  
- Collega il modulo a un nuovo Google Sheet: vai su "Risposte" > "Crea foglio di lavoro".  

### 2. Creare il modello Google Docs
- Crea un nuovo documento in [Google Docs](https://docs.google.com).  
- Inserisci i segnaposti nel formato `{Nome}`, `{Cognome}`, `{Corso}` dove desideri che appaiano i dati.  
- Salva il documento.  

### 3. Ottenere gli ID necessari
#### ID del modello Google Docs
- Apri il documento in Google Docs.  
- Copia l'ID dal link nel browser. L'ID è la stringa tra `/d/` e `/edit`:

https://docs.google.com/document/d/1AbCDeFgHiJkLmNoPqRsTuVwXyZ/edit

ID: `1AbCDeFgHiJkLmNoPqRsTuVwXyZ`

#### ID della cartella PDF
- Vai su [Google Drive](https://drive.google.com) e crea una cartella per i PDF generati.  
- Copia l'ID dal link della cartella, la stringa dopo `/folders/`:

https://drive.google.com/drive/folders/1AbCDeFgHiJkLmNoPqRsTuVwXyZ

ID: `1AbCDeFgHiJkLmNoPqRsTuVwXyZ`

#### ID della cartella temporanea
- Crea un'altra cartella in Google Drive per le copie temporanee.
- Copia l'ID dal link, come per la cartella PDF.

### 4. Configurare lo script Google Apps
- Apri il Google Sheet collegato al Form.
- Vai su `Estensioni > Apps Script`.
- Incolla il codice dello script (`auto_email.gs`).
- Sostituisci gli ID nel codice con quelli ottenuti.
- Salva lo script.

### 5. Impostare il trigger
- Nel editor di Apps Script, vai su "Triggers" (icona dell’orologio).
- Clicca "Add Trigger" (Aggiungi trigger).
- Imposta il trigger per eseguire `afterFormSubmit` "On form submit".

### 6. Testare
- Compila il modulo di prova.
- Verifica che l'email venga inviata correttamente con l’allegato PDF.

---

## 🇮🇹 Modello Google Docs anonimo
Esempio di contenuto del modello `.docx`:

Modulo Informativo

Corso: {Corso}
Partecipante: {Nome e Cognome}
Email: {Email}

Si prega di leggere attentamente le informazioni e restituire il modulo firmato via email.

