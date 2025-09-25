import app from './src/app.js'
// sem banco de dados, a porta é fixa
const PORT = 3000

app.listen(PORT, ()=>{
    console.log(`Servidor OnFire em http://localhost:${PORT}`)
})