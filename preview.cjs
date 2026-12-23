const http = require('node:http')
const fs = require('node:fs')
const files = new Map([['/', ['index.html','text/html; charset=utf-8']], ['/index.html',['index.html','text/html; charset=utf-8']], ['/art.js',['art.js','text/javascript']], ['/avatar.jpg',['avatar.jpg','image/jpeg']]])
const url = 'http://127.0.0.1:1805/'
function openPreview() {
  if(process.argv.includes('--open')) require('node:child_process').spawn('explorer.exe',[url],{windowsHide:true})
}
files.set('/Shreshth-Verma-Resume.pdf',['Shreshth-Verma-Resume.pdf','application/pdf'])
const server=http.createServer((req,res)=>{
 const file=files.get(req.url)
 if(!file){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':file[1],'Cache-Control':'no-store'})
 res.end(fs.readFileSync(__dirname+'/dist/'+file[0]))
})
server.on('error',async e=>{
 if(e.code==='EADDRINUSE' && (await (await fetch(url)).text()).includes('Shreshth Verma'))return openPreview()
 throw e
})
server.listen(1805,'127.0.0.1',()=>{console.log(url);openPreview()})
