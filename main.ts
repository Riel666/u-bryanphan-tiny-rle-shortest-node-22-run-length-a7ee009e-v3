r=require('fs'),[i]=r.readdirSync(p='/input/')
r.writeFileSync('/output/'+i.slice(0,-2)+'out',(r.readFileSync(p+i)+'').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
