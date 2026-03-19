const express = require('express');

const app = express();

app.use(express.json());

// endpoints para pagar pedidos
app.get('/api/orders', (req, res)=>{
    res.send("Lista de pedidos:")
});

app.listen(3000, ()=>{
    console.log("Servidor rodando na porta 3000")
});