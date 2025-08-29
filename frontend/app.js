// express app that serves html files

var express = require('express');
var app = express();
var path = require('path');

app.set('view engine', 'ejs');

const_URL = 'http://localhost:8000/api';
// const_URL = 'http://localhost:3000/api';


const fetch = (...args) =>
    import('node-fetch').then(({ default: fetch }) => fetch(...args));

// ...existing code...
app.get('/', async function (req, res) {
    const options = {
        method: 'GET'
    };
    try {
        let response = await fetch(URL, options);
        response = await response.json();
        res.render('index', response);
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: 'Internal Server Error' });
    }
});
// ...existing code...

app.listen(3000, function() {
    console.log('Server is running on port 3000');
});