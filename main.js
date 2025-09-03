const express = require('express')
const { log } = require('node:console')
const app = express()
const PORT = 3000

app.use(express.static('public'))

app.listen(PORT, ( ) => {
console.log(`Server is running on http://localhost:${PORT}`)
})

app.get('/',(req, res) => {
res.send('Server del mio blog')
})

app.get('/bacheca',(req, res) => {
const bacheca = [
{
    titolo: 'Ciambellone tradizionale',
    contenuto: 'Un dolce classico, perfetto per la colazione o la merenda',
    immagine: 'images/ciambellone.jpeg',
    tags: ['dolce', 'tradizionale', 'colazione', 'merenda'],
},
{
    titolo: 'Crecker alla barbabietola',
    contenuto: 'Snack salato e colorato, ideale per aperitivi e merende',
    immagine: 'images/cracker_barbabietola.jpeg',
    tags: ['snack', 'salato', 'aperitivo'],
},
{
    titolo: 'Pane fritto dolce',
    contenuto: 'Dolce tradizionale, semplice e zuccheroso',
    immagine: 'images/pane_fritto_dolce.jpeg',
    tags: ['dolce', 'semplice', 'veloce'],
},
{
    titolo: 'Pasta alla barbabietola',
    contenuto: 'Un primo ideale vegetariano, fresco e colorato',
    immagine: 'images/pasta_barbabietola.jpeg',
    tags: ['primo', 'colorato', 'vegetariano'],
},
{
    titolo: 'Torta paesana',
    contenuto: 'Dolce tradizionale, arricchito di pinoli, cacao, latte e uvetta',
    immagine: 'images/torta_paesana.jpeg',
    tags: ['dolce', 'pinoli', 'cacao', 'uvetta'],
},
]

res.json(bacheca)

})