require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
  res.send('karandotcom')
})

app.get('/github', (req, res) => {
  res.send('<h1>Please login into my github account</h1>')
})

app.get('/youtube', (req, res) => {
  res.send('<h2>Subscribe to my youtube channel</h2>')
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})