import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { routes } from '../routes/main.js';

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());

app.use(routes);

app.listen(PORT, () => {
  console.log(`Servidor rodando: http://localhost:${PORT}`)
})