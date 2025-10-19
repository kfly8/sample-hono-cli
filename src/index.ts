import { Hono } from 'hono'
import { basicAuth } from 'hono/basic-auth'

const app = new Hono()

// 全てのエンドポイントにBasic認証を適用
app.use(
  '*',
  basicAuth({
    username: 'hono',
    password: 'secret',
  })
)

app.get('/', (c) => {
  return c.json({ message: 'Hello' })
})

export default app
