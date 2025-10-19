import { describe, test, expect } from 'vitest'
import app from './index'

describe('GET /', () => {
  test('認証なしの場合は401を返す', async () => {
    const res = await app.request('/')
    expect(res.status).toBe(401)
    expect(await res.text()).toBe('Unauthorized')
    expect(res.headers.get('WWW-Authenticate')).toBe('Basic realm="Secure Area"')
  })

  test('正しい認証情報の場合は200とJSONを返す', async () => {
    const credentials = btoa('hono:secret')
    const res = await app.request('/', {
      headers: {
        Authorization: `Basic ${credentials}`,
      },
    })
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ message: 'Hello' })
  })

  test('間違った認証情報の場合は401を返す', async () => {
    const credentials = btoa('wrong:credentials')
    const res = await app.request('/', {
      headers: {
        Authorization: `Basic ${credentials}`,
      },
    })
    expect(res.status).toBe(401)
    expect(await res.text()).toBe('Unauthorized')
  })
})
