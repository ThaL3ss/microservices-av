import Fastify from 'fastify'

const app = Fastify({ logger: true })

const PRODUCT_SERVICE =
  process.env.PRODUCT_SERVICE_URL || 'http://localhost:3001'
const ORDER_SERVICE =
  process.env.ORDER_SERVICE_URL   || 'http://localhost:3002'

app.get('/products', async (_req, reply) => {
  const res = await fetch(`${PRODUCT_SERVICE}/products`)
  const data = await res.json()
  return reply.status(res.status).send(data)
})

app.get('/products/:id', async (req: any, reply) => {
  const res = await fetch(`${PRODUCT_SERVICE}/products/${req.params.id}`)
  const data = await res.json()
  return reply.status(res.status).send(data)
})

app.get('/orders', async (_req, reply) => {
  const res = await fetch(`${ORDER_SERVICE}/orders`)
  const data = await res.json()
  return reply.status(res.status).send(data)
})

app.post('/orders', async (req: any, reply) => {
  const res = await fetch(`${ORDER_SERVICE}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req.body),
  })
  const data = await res.json()
  return reply.status(res.status).send(data)
})

app.get('/health', async () => ({
  status:    'ok',
  timestamp: new Date().toISOString(),
}))

app.listen({ port: 3000, host: '0.0.0.0' }, (err) => {
  if (err) { app.log.error(err); process.exit(1) }
})
