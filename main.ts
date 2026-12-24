import f from'node:fs'
let{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,n=f.readdirSync(i)[0],k=r=>r.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',(f.readFileSync(i+'/'+n)+'').slice(0,-1).split('\n').sort((a,b)=>(a=k(a))<(b=k(b))?-1:a>b).join('\n')+'\n')