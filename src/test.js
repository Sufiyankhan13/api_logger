const express= require('express');

const logger = require('./index');



const app= express();

app.use(logger())
app.get('/api/test', (req, res) => {
    res.send('hello')
})

app.get('/api/error', (req, res) => {
    res.status(500).send('server error')  // 500 - red
})

app.get('/api/notfound', (req, res) => {
    res.status(404).send('not found')  // 404 - yellow
})

app.listen(3000, () => {
    console.log('server running on port 3000')
})