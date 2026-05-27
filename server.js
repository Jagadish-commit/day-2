const express = require('express')

const app = express() // server instance create karna

app.get('/',(req,res) =>{
    res.send('Hello world')
})

app.get('/about',(req,res) =>{
    res.send('About page')
})

app.get('/contact',(req,res) =>{
    res.send('Contact Page')
})

app.listen(3000) // server start karna