import { Router } from 'express';
import type { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';

const routes = Router();

const users: any[] = [];

routes.get('/', (req: Request, res: Response) => {
  return res.json({message: "API rodando"});
});

routes.get('/users', (req: Request, res: Response) => {
  return res.json({message: "Você está na página de usuários"});
})

routes.post('/users', async (req: Request, res: Response) => {
  const {name, email, password, role} = req.body;

  const id = uuidv4();

  const passwordHash = await bcrypt.hash(password, 10);

  const newUser = {
    id, name, email, password: passwordHash, role
  }

  users.push(newUser);

  return res.status(201).json({
    message: "Usuário criado com sucesso!",
    user: {name, email, role}
  })
})

routes.put('/users', (req: Request, res: Response) => {
  return res.json({message: "Você atualizou o usuário"});
})

export { routes };