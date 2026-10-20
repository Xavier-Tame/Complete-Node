import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import hbs from 'hbs'
import { getWeatherForAddress } from './weather-geocode.js'

const app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const viewsPath = path.join(__dirname, 'templates/views')
app.set('views', viewsPath)

const partialsPath = path.join(__dirname, 'templates/partials')
hbs.registerPartials(partialsPath)

app.set('view engine', 'hbs')


app.get('', (req, res) => {
    res.render('index', {
        title: 'My title',
        name: 'Xavier Tame'
    })
})

app.get('/weather', (req, res) => {

    getWeatherForAddress(req.query.address)
        .then(data => res.send(
            `It is currently ${data.current.temperature_2m}${data.current_units.temperature_2m} in ${req.query.address}`
        ))
        .catch(error => res.send(
            `Something went wrong: ${error}`
        ))


})

app.use((req, res) => {
    res.status(404).render('404', {
        title: '404',
        name: 'Xavier Tame',
        errorMessage: 'Page not found.'
    })
})

app.listen(3000, () => {
    console.log('Server is up on port 3000.')
})