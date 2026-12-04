const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

const db = new sqlite3.Database(path.join(__dirname, "bookings.db"));
db.run(`
  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    track TEXT NOT NULL,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

app.post("/api/bookings", (req, res) => {
  const clean = (v = "") => String(v).replace(/[<>]/g, "").trim();
  const name = clean(req.body.name);
  const email = clean(req.body.email);
  const track = clean(req.body.track);
  const notes = clean(req.body.notes);

  if (!name || !email || !track) {
    return res.status(400).json({ ok: false, message: "Name, email, and track are required." });
  }

  db.run(
    "INSERT INTO bookings (name, email, track, notes) VALUES (?, ?, ?, ?)",
    [name, email, track, notes],
    function (err) {
      if (err) return res.status(500).json({ ok: false, message: "Failed to save booking." });
      return res.status(201).json({ ok: true, id: this.lastID });
    }
  );
});

app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`));

const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');

function markSubmitted(button, labelText = "Request Submitted") {
  if (!button) return;
  button.classList.add("is-submitted");
  button.disabled = true;
  if ("value" in button && button.tagName === "INPUT") {
    button.value = labelText;
  } else {
    button.textContent = labelText;
  }
}

<link rel="stylesheet" href="Style.css">
