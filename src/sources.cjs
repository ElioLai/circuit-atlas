
const fs=require('node:fs'),vm=require('node:vm')
const files=['catalog','parts','sources','extras']
const {course,sources}=vm.runInNewContext(files.map(name=>fs.readFileSync(`src/course/${name}.js`,'utf8')).join('\n;\n')+'\n;({course,sources})')
const md=['# 电子电路 · 资料索引','','2026-12-27 按课程编号核对。每行标题为链接，章节和文档号用于定位。同一来源可支撑多个实验，教学假设另见 [依据与边界](依据与边界.md)。','','| 对应课次 | 标题 | 位置 |','|---|---|---|']
for(const [k,[name,section,url]] of Object.entries(sources)){
 const nums=course.filter(x=>x.source.includes(k)).map(l=>String(l.idx+1).padStart(2,'0'))
 if(!nums.length||!url.startsWith('https://'))throw new Error(k)
 md.push(`| ${nums.join('、')} | [${name}](<${url}>) | ${section} |`)
}
md.push('| 器件小实验 | [Littelfuse · Fuseology Design Guide](https://m.littelfuse.com/~/media/electronics/product_catalogs/littelfuse_fuseology_selection_guide.pdf%20.pdf#page=6) | Derivation of Nominal Melting I²t |')
fs.writeFileSync('资料索引.md',md.join('\n')+'\n')

