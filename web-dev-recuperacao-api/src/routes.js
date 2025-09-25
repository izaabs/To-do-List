import { Router } from 'express'

// armazenamento em memória
let tasks = []
let nextId = 1

const router = Router()

// ---ROTAS DO TRABALHO (CRUD)

// rota 1: POST /tarefas (criar) - http://localhost:3000/api/tarefas
router.post('/tarefas', (req, res)=>{
  const{title}=req.body
  if(!title){
    return res.status(400).json({error:'O campo "title" é obrigatório.'})
  }
  const newTask={
    id: nextId++,
    title,
    completed: false
  }
  tasks.push(newTask)
  res.status(201).json(newTask)
})

// rota 2: GET /tarefas (listar todas) - http://localhost:3000/api/tarefas
router.get('/tarefas', (req, res)=>{
  res.json(tasks)
})

// rota 3: PUT /tarefas/:id (atualizar) - http://localhost:3000/api/tarefas/? (? = id da tarefa)
router.put('/tarefas/:id', (req, res)=>{
  const id = parseInt(req.params.id)
  // Recebendo chaves JSON
  const { title, completed } = req.body
  const taskIndex = tasks.findIndex(t => t.id === id)

  if(taskIndex === -1){
    return res.status(404).json({error:'Tarefa não encontrada.'})
  }
  if(title !== undefined){
    tasks[taskIndex].title = title
  }
  if(completed !== undefined){
    tasks[taskIndex].completed=completed
  }
  res.json(tasks[taskIndex])
})

// rota 4: DELETE /tarefas/:id (excluir) - http://localhost:3000/api/tarefas/? (? = id da tarefa)
router.delete('/tarefas/:id', (req, res)=>{
  const id = parseInt(req.params.id)
  const initialLength = tasks.length

  tasks = tasks.filter(t => t.id !== id)
  if(tasks.length === initialLength){
    return res.status(404).json({error: 'Tarefa não encontrada.'})
  }
  res.status(200).json({
      message: 'Tarefa excluída com sucesso.'
  })
})

// rota de teste
router.get('/health', (_, res)=>res.json({status: 'ok', api: 'up'}))

export default router
