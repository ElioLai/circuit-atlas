
// Plain HTML handout, built from the catalog to keep lesson numbers and links aligned.
const fs=require('node:fs'),vm=require('node:vm')
const js=fs.readFileSync('src/course/catalog.js','utf8')
const {course,stages}=vm.runInNewContext(js+'\n;({course,stages})')
const zh=str=>str.split('|')[0]
const tasks=[
 [
 '灯泡怎么知道另一根线断了？',
 '先看一圈白点，再点「自己接线」。可以请一个人指着电流的去路，另一个人找回来的路。',
 '先让开关控制一盏灯。再换成两盏，想办法让一盏灭了，另一盏还亮。',
 ['材料或接法','我猜会怎样','我看到什么','还能走完一圈吗'],
 ['铜片 / 石墨 / 橡皮','取下串联的 B','断开并联的 B'],
 '画出最后一种接法，用箭头标满从电池正极到负极的路。灯泡用了什么？又有什么没被用掉？',
 '铜片和石墨能接通，石墨样品让灯暗一些。串联取下一只会断开整条路，并联时另一条路仍然接通。灯把电能转成光和热，电荷没有消失。'
 ],
 [
 '能不能只看两组数就认出电阻？',
 '先用「一秒通过多少电荷」说清 A 和 C 的区别。到欧姆定律一课，把电阻固定在 150 Ω。',
 '改变电压，逐次点「记一笔」。把电流从 mA 换成 A，再计算电阻。最后回到电表课，交换红黑表笔。',
 ['电压 U','电流 / mA','电流 / A','U ÷ I / Ω'],
 ['1.5 V','3 V','6 V'],
 '同一只电阻，电压加倍后功率变成几倍？如果把电阻换成 LED，原来的计算还够用吗？',
 '三次电流为 10、20、40 mA，换成 A 后分别是 0.01、0.02、0.04。三个比值都是 150 Ω。功率变成四倍。LED 有方向和非线性压降，串联电阻只能分到剩余电压。'
 ],
 [
 '同一电源，为什么两次读数不同？',
 '在「电动势与内阻」中重置。保持电动势和内阻，修改负载。每次都记下电流和端电压。',
 '先用两次读数估计 r 和 E，再用第三次数据检验。把电压表当成负载，去分压器一课观察测量误差。',
 ['负载','电流 I / A','端电压 U / V','负载功率 / W'],
 ['10 Ω','4 Ω','2 Ω'],
 '写出 r = (U₁−U₂)/(I₂−I₁) 的量纲。怎样选两个点才能减少读数舍入的影响？',
 '第一组 0.5 A、5 V，第二组 1 A、4 V，得到 r = 2 Ω、E = 6 V。第三组 1.5 A、3 V，功率 4.5 W。电流差过小会放大误差。分压器两臂各 10 kΩ 时输出 3 V，并接 10 kΩ 电压表后降至 2 V。'
 ],
 [
 '为什么读数很细，信号却看错了？',
 '先把滤波器设在截止频率，观察相位。进入「采样与量化」，固定 7 Hz 余弦。',
 '只改采样率或位数其中一项。对照绿色采样点和蓝线，比较电压分辨率与可识别频率。',
 ['采样率 / 位数','采样间隔','每格 / mV','折叠后 / Hz'],
 ['10 Sa/s、4 位','10 Sa/s、10 位','30 Sa/s、10 位'],
 '在采样之前加入低通滤波器能解决什么问题？为什么只把位数提高到 12 位也不能代替它？',
 '前两组的余弦样点都与 3 Hz 重合。第三组能分辨 7 Hz。4 位每格约 206.25 mV，10 位约 3.22 mV。提高位数减小量化间隔。采样前限制带宽才有助于避免带外信号折叠进来。'
 ],
 [
 '同时看两根线，电流去哪了？',
 '进入「差模与共模」，固定频率。每组设置完成后都点 T/4，让瞬时读数与峰值系数相符。',
 '两根线都按向右为正，橙线向左为正。对照两根线的电流之和与外部回流。再比较短回流和绕行。',
 ['差模 / 每线共模','I₁ / mA','I₂ / mA','外部回流 / mA'],
 ['10 / 0 mA','0 / 5 mA','10 / 5 mA'],
 '在 0.1 A 峰值、1 MHz 下，5 nH 和 50 nH 各有多少峰值压降？为什么不能仅凭这张图判定 EMC 是否合格？',
 '三组依次为 (10, −10, 0)、(5, 5, 10)、(15, −5, 10) mA。压降约 3.142 mV 与 31.42 mV。这里给定电流，合并外部路径，未计算辐射和标准测量链。'
 ],
 [
 '用一条测量链控制机箱指示灯',
 '打开综合设计。把分压、缓冲、RC、采样、故障判断、LED 依次指给同伴看。先预测，再查「设计复核」。',
 '先让温度、滤波和限流三项都满足，再依次看四种工况。改一次电容，对比噪声和温度阶跃。最后选「记一笔」保留参数。',
 ['工况','输出 / V','ADC 码','指示灯和故障状态'],
 ['25 °C','50 °C','探头开路','探头短路'],
 '填写上拉电阻、点亮码上限、滤波电容、限流电阻。列出一个真实设备上还需要复核、在本模型里没有体现的因素。',
 '一组可行值为 10 kΩ、350、4.7 µF、330 Ω。25 °C 指示灭，50 °C 指示亮。开路和短路分别读 1023 和 0，均优先标记故障。可再考虑自热、器件公差以外的漂移、传感器安装或热惯性。'
 ]
]
const pages=tasks.map(([title,intro,work,headers,inputs,prompt,answer],i)=>{
 const links=course.filter(x=>x.stage===i).map(l=>`<a href="index.html#${l.id}" target="_blank" rel="noopener">${String(l.idx+1).padStart(2,'0')} ${zh(l.title)}</a>`).join('')
 return `<article>
 <header><b>Circuit Atlas</b>　${zh(stages[i][0])}　·　${i+1} / 6</header>
 <h1>${title}</h1><nav>${links}</nav>
 <h2>先说出你的预测</h2><p>${intro}</p><div class="write"></div>
 <h2>动手验证</h2><p>${work}</p>
 <table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${inputs.map(x=>`<tr><td>${x}</td><td></td><td></td><td></td></tr>`).join('')}</tbody></table>
 <h2>用自己的话解释</h2><p>${prompt}</p><div class="write"></div><div class="write"></div>
 <details><summary>展开参考结果</summary><p>${answer}</p></details>
 <footer>仅做屏幕仿真。不要接入真实电源、仪器、医疗设备或人体。参数均为练习设定。</footer></article>`
}).join('')
const html=`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>电子电路实验室 · 分级任务单</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#edf3fa;color:#183454;font:16px/1.7 "Segoe UI","Microsoft YaHei",sans-serif}
article,.intro{max-width:790px;padding:32px 46px;margin:20px auto;background:white;border-radius:20px}header,footer{color:#5c7390;font-size:14px}header b,a,summary{color:#0763d0}h1{font-size:26px;line-height:1.4}h2{font-size:18px;margin:22px 0 5px}
nav{display:flex;gap:5px 12px;flex-wrap:wrap}a{font-size:14px;text-underline-offset:3px}
p{margin:6px 0}table{margin-top:14px;border-collapse:collapse;table-layout:fixed;width:100%;font-size:14px}
th,td{padding:9px;border:1px solid #c7d8ea;text-align:left;height:46px}th{background:#f2f8ff}
.write{height:33px;border-bottom:1px solid #bacfe1}details{padding:13px;background:#f6faff;border-radius:12px;margin-top:20px}summary{cursor:pointer}
button{background:#0865da;color:white;border:0;padding:9px 14px;font:inherit;border-radius:9px;cursor:pointer}
footer{padding-top:17px;margin-top:20px;border-top:1px solid #dee6ee}
@media(max-width:670px){body{font-size:15px}article,.intro{padding:17px;margin:10px}h1{font-size:22px}th,td{padding:4px;font-size:12px}}
@page{size:A4;margin:16mm}
@media print{body{background:white;font-size:11pt}.intro,details{display:none}article{padding:0;margin:0;border-radius:0;break-after:page}article:last-child{break-after:auto}h1{font-size:20pt}a{font-size:10pt;text-decoration:none}td{height:14mm}.write{height:10mm}footer{font-size:9pt}}
</style>
<div class="intro"><button onclick="print()">打印六页任务单</button><p>每一页可以单独使用。点击蓝色课名打开本地实验，先想一想，再动手。记录填在打印出来的空格里，或用实验中的「记一笔」。网页能展开参考结果，打印时会隐藏。</p></div>
${pages}</html>`
fs.writeFileSync('审阅/分级任务单.html',html)

