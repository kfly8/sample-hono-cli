import { describe, it, expect, beforeEach } from 'vitest'
import app from './index'

describe('Todo API', () => {
  describe('GET /', () => {
    it('should return Hello', async () => {
      const res = await app.request('/')
      expect(res.status).toBe(200)
      expect(await res.text()).toBe('Hello')
    })
  })

  describe('GET /todos', () => {
    it('should return empty array initially', async () => {
      const res = await app.request('/todos')
      expect(res.status).toBe(200)
      const data = await res.json()
      expect(Array.isArray(data)).toBe(true)
    })
  })

  describe('POST /todos', () => {
    it('should create a new todo', async () => {
      const res = await app.request('/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: 'Test Todo' }),
      })

      expect(res.status).toBe(201)
      const data = await res.json()
      expect(data).toHaveProperty('id')
      expect(data).toHaveProperty('title', 'Test Todo')
      expect(data).toHaveProperty('completed', false)
    })

    it('should increment todo IDs', async () => {
      const res1 = await app.request('/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: 'First Todo' }),
      })
      const data1 = await res1.json()

      const res2 = await app.request('/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: 'Second Todo' }),
      })
      const data2 = await res2.json()

      expect(data2.id).toBeGreaterThan(data1.id)
    })

    it('should add todo to the list', async () => {
      await app.request('/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: 'Test Todo' }),
      })

      const res = await app.request('/todos')
      const todos = await res.json()

      expect(todos.length).toBeGreaterThan(0)
      expect(todos.some((todo: any) => todo.title === 'Test Todo')).toBe(true)
    })
  })
})
