import { readFileSync } from 'fs'
import { createServer } from 'http'

createServer((_req, res) => {
  res.setHeader('content-type', 'application/json')
  res.end(readFileSync('data/leads/seatable-rows.json'))
}).listen(3211, () => console.log('serving rows on 3211'))
