const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config();
console.log("URI:", process.env.MONGODB_URI);
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGODB_URI);

const Pokemon = mongoose.model('pokemon', new mongoose.Schema({
    name: String,
    type: String,
    level: Number,
    nature: String
}));

app.get('/api/pokemon', async (req, res) => {
    const pokemon = await Pokemon.find();
    res.send(pokemon);
    console.log("Fetched All Pokemon");
});

app.post('/api/pokemon', async (req, res) => {
    const pokemon = new Pokemon(req.body);
    await pokemon.save();
    res.send(pokemon);
    console.log("Added new Pokemon:", pokemon);
});

app.listen(3000, () => {
    console.log("Server is running on port 3000!");
});

app.delete('/api/pokemon/:id', async(req, res) => {
    await Pokemon.findByIdAndDelete(req.params.id);
    res.status(204).send;
})

app.put('/api/pokemon/:id', async(req, res) => {
    const updatePokemon = await Pokemon.findByIdAndUpdate
    (req.params.id, req.body, {new: true});
    res.send(updatePokemon);
})