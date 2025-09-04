const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const app = express()

dotenv.config();
app.use(cors());
app.use(express.json());

// подключение к MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Mon подключена'))
  .catch(err => console.log('Ошибка подключения к MongoDB:', err));

// схема реакции
const LiceSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, unique: true }, // ново
  likeCount: { type: Number, required: false },
  dizlace: { type: Number, required: false },
  coment: { type: String, required: false },
  views: { type: Number, required: true }
  
}, { timestamps: true });

const Lices = mongoose.model('Lices', LiceSchema);

app.get('/lice', async (req, res) => {
  try {
    const data = await Lices.find();
    res.json(data);
  } catch (err) {
    console.error('Ошибка при получении данных:', err);
    res.status(500).json({ error: 'Не удалось получить данные' });
  }
});

app.post('/reaction', async (req, res) => {
  try {
    const { deviceId, likeCount, dizlace, coment, views } = req.body;

    const updated = await Lices.findOneAndUpdate(
      { deviceId }, // ищем именно эту запись
      { likeCount, dizlace, coment, views },
      { new: true, upsert: true } // если нет — создаём новую
    );

    res.json(updated);
  } catch (err) {
    console.error('Ошибка при сохранении реакции:', err);
    res.status(500).json({ error: 'Не удалось сохранить реакцию' });
  }
});



module.exports = app;
