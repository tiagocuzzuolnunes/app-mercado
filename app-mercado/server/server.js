require('dotenv').config()
const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors')

const app = express();

// Use an environment variable for your MongoDB URI
const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("Connection error", err));

app.get('/data', async (req, res) => {
    // Logic to fetch data from MongoDB
    res.json({ message: "Hello from the backend!" });
});

app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));

const Item = require('./server/Item')

//CREATE
app.post('/items', async (req, res) => {
    const newItem = new Item(req.body);
    await newItem.save();
    res.json(newItem);
})

//READ
app.get('/items', async (req, res) => {
    const items = await Item.find()
    res.json(items)
})

//UPDATE
app.put('/items/:id', async (req, res) => {
    const updatedItem = await Item.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json(updatedItem)
})

//DELETE
app.delete('/items/:id', async (req, res) => {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" }); 
})