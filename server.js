import express from 'express'

const app = express()
const users = []


app.use(express.json())
//criando rota pegar
app.post('/usuarios', (req, res)=>{

    users.push(req.body)

    res.status(201).json(req.body)
})

//criando rota mostrar
app.get('/usuarios', (req, res) => {
    //res.send('ok de boa')
    res.status(200).json(users)
})

app.listen(3000)


// parei 38:33