require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Transaction = require('./models/Transaction');

const app = express();

app.use(express.json()); 
app.use(cors()); 


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Conectado!'))
  .catch(err => console.error('Erro no MongoDB:', err));


app.get('/api/transactions', async (req, res) => {
  try {
    
    const list = await Transaction.find().sort({ date: -1 });
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.post('/api/transactions', async (req, res) => {
  try {
    const newItem = new Transaction(req.body);
    await newItem.save();
    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


app.delete('/api/transactions/:id', async (req, res) => {
  try {
    await Transaction.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));