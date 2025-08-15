import express from 'express';
import cors from 'cors';
import rotaLed from './routes/rotaLed.js';
import rotaBoia from './routes/rotaBoia.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get ('/', (req, res) => {
    res.json('API no ar')
 })

 app.get ('/api/status', rotaLed.lerStatus);
 app.post('/api/comando', rotaLed.enviaComando);

//rota da boia
app.get('/api/statusBoia', rotaBoia.lerBoia)

 const porta = 3000;
    app.listen(porta, () => {
        console.log(` Servidor rolando em http://localhost:${porta}`);
    });