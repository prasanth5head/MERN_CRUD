//import the libraries
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
//initialize the app
const app = express();
const PORT = process.env.PORT;

//middleware
app.use(cors());
app.use(express.json());

//connect to mongodb
mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

//Create a Model
const Person = mongoose.model('Person', {name : String, age: Number}, "person");

//Read All the people
app.get('/', async (req, res) => {
    try {
        const people =  await Person.find();
        res.json(people);
    } catch (err) {
        res.status(500).send(err);
    }
});

//Create a person
app.post('/', async (req, res) => {
    try {
        const newPerson = await Person.create(req.body);
        res.json(newPerson);
    } catch (err) {
        res.status(500).send(err);
    }
});

    
//Update a person
app.put('/:id', async (req, res) => {
    try {
        const updatedPerson = await Person.findByIdAndUpdate(req.params.id, req.body, {new: true});
        res.json(updatedPerson);
    } catch (err) {
        res.status(500).send(err);;
    }
});

//Delete a person
app.delete('/:id', async (req, res) => {
    try {
        await Person.findByIdAndDelete(req.params.id);
        res.json({message: 'Person deleted'});
    } catch (err) {
        res.status(500).send(err);
    }
});
//start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});