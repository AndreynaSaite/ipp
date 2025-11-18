const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Раздаём статические файлы
app.use(express.static("public"));

// Простая база данных в памяти
let contacts = [
  { id: 1, name: "Иван", phone: "123" },
  { id: 2, name: "Мария", phone: "456" }
];

// Получить все контакты
app.get("/api/contacts", (req, res) => {
  res.json(contacts);
});

// Добавить контакт
app.post("/api/contacts", (req, res) => {
  const newContact = {
    id: Date.now(),
    name: req.body.name,
    phone: req.body.phone
  };
  contacts.push(newContact);
  res.json(newContact);
});

// Удалить контакт
app.delete("/api/contacts/:id", (req, res) => {
  const id = Number(req.params.id);
  contacts = contacts.filter(c => c.id !== id);
  res.json({ success: true });
});

// Render автоматически подставит порт
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
