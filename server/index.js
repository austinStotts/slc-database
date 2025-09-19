let express = require('express');
let cors = require('cors');
let query = require('./query.js');
let app = express();

app.use(cors())

app.get('/readAll', (req, res) => {
    query.readAll()
    .then(data => {
        res.send(JSON.stringify(data))
    });
})

app.get('/readEntry', (req, res) => {
    console.log('readEntry request');
    query.readEntry(req.query.showid)
    .then(data => {
        res.send(JSON.stringify(data))
    });
})

app.get('/updateEntry', (req, res) => {
    let show = JSON.parse(req.headers.data);
    query.readEntry(show.showid)
    .then(request => { 
        if(!request) { // does not exist

        } else { // already exists

        }
    })
})

app.listen(4862, () => { console.log('roger roger') })