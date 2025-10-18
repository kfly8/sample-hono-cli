import { Hono } from 'hono'

const app = new Hono()

type Todo = {
  id: number
  title: string
  completed: boolean
}

let todos: Todo[] = []
let nextId = 1

app.get('/', (c) => {
  return c.text('Hello')
})

app.get('/todos', (c) => {
  return c.json(todos)
})

app.post('/todos', async (c) => {
  const body = await c.req.json<{ title: string }>()
  const newTodo: Todo = {
    id: nextId++,
    title: body.title,
    completed: false
  }
  todos.push(newTodo)
  return c.json(newTodo, 201)
})

export default app
