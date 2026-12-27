const key = '12e94d01562d090724a3e9a515717217'
const host = 'www.aiagentship.com'
const keyLocation = `https://${host}/${key}.txt`
const sitemap = await fetch(`https://${host}/sitemap.xml`).then((r) => r.text())
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(`https://${host}`))
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
})
console.log('status', res.status)
console.log('urls', urlList.length)