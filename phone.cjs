const http=require('node:http'), fs=require('node:fs'), os=require('node:os')
const wifi=os.networkInterfaces()['Wi-Fi'].find(a=>a.family==='IPv4' && a.address.startsWith('192.168.'))
const prefix=process.env.PORTFOLIO_PATH || '/'+require('node:crypto').randomBytes(9).toString('base64url')+'/'
const files=new Map([['',['index.html','text/html; charset=utf-8']],['art.js',['art.js','text/javascript']],['avatar.jpg',['avatar.jpg','image/jpeg']]])
files.set('Shreshth-Verma-Resume.pdf',['Shreshth-Verma-Resume.pdf','application/pdf'])
const server=http.createServer((req,res)=>{
 const file=req.url.startsWith(prefix)&&files.get(req.url.slice(prefix.length))
 if(!file||!req.socket.remoteAddress.startsWith(wifi.address.slice(0,wifi.address.lastIndexOf('.')+1))){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':file[1],'Referrer-Policy':'no-referrer','Cache-Control':'no-store'})
 res.end(fs.readFileSync(__dirname+'/dist/'+file[0]))
})
server.listen(1806,wifi.address,()=>console.log('http://'+wifi.address+':1806'+prefix))
setTimeout(()=>server.close(),Number(process.env.PORTFOLIO_REMAINING)||4*3600000)
