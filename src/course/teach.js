
// A prediction has a reproducible example. A separate goal needs a manual edit.
function teach(id,prompt,quiz,example,goal,pass,hint,intuition,equation,review){
 Object.assign(labs[id],{prompt,quiz,example,goal,pass,hint,intuition,equation,review})
}
const near=(a,b)=>Math.abs(a-b)<1e-8
teach('loop','点一下上方开关，再把下面的线拔开。|Tap the top switch. Then unplug the bottom wire.',
 ['开关合上了，下面的线没接好，灯会亮吗？|Switch closed but return lead unplugged. Will it light?','会亮|Yes','不会亮|No',1,
 '电流需要走完一圈。只有去的路，灯泡不会一直亮。|A steady current needs a complete path back to the battery.'],
 {s:1,w:0},'让灯熄灭，再让它重新亮起来。|Turn the bulb off, then light it again.',
 (p,m,h)=>h.dark&&m.i>0,'先点开关，再点一次。也可以拔下再接好回路线。|Tap the switch twice, or unplug and reconnect the wire.',
 '电池提供能量。沿白点从正极出发，经过开关和灯泡，最后回到负极。灯泡把电能变成光和热，电荷没有被吃掉。|Trace the external path from + through the switch and bulb to −. The bulb changes electrical energy into light and heat. Charge keeps moving.',
 '闭合时 I = U/R = 3 V ÷ 30 Ω = 0.1 A。断开时 I = 0。白点方向按正电荷定义，金属中的电子漂移方向相反。灯丝用定值电阻近似。|Closed: I = 3 V / 30 Ω = 0.1 A. Open: I = 0. Electrons in metal drift opposite to conventional current. Fixed filament resistance.',
 '灯不亮时先看开关，再沿整圈找断点。试试同时断开两处，只修好其中一处。|Open both gaps. Repair one at a time and trace the remaining break.')
teach('link','把不同材料放进缺口，看看灯光有什么变化。|Put a material in the gap and watch the light.',
 ['铅笔芯里的石墨能让灯亮吗？|Can graphite pass current?','能，可能暗一点|Yes, more dimly','完全不能|No',0,
 '石墨也能导电。这一块石墨比铜片更难让电流通过。|Graphite conducts. This sample resists current more than copper.'],
 {mat:2},'找到能让灯亮的两种材料。|Find both conducting materials.',
 (p,m,h)=>h.copper&&h.graphite,'先选铜片，再试石墨。看两次亮度。|Compare copper and graphite.',
 '绝缘体在这个实验里几乎没有电流通过。导体也会阻碍电流，阻碍越大，灯泡得到的功率越小。|Insulators conduct negligibly here. A resistive link reduces power in the lamp.',
 '示例把铜片当成 0 Ω，石墨段取 60 Ω，空隙与橡皮按开路算。I = 3/(30 + R) A。真实电阻还取决于尺寸、接触和温度。|Illustrative links: copper 0 Ω, graphite 60 Ω, gap and rubber open. I = 3/(30 + R) A. Dimensions, contacts and temperature matter.',
 '能导电不代表电阻完全相同。比较材料时，尽可能保持长度、粗细和接触方式相同。|Compare specimens of equal geometry and contact conditions.')
teach('series','拿掉第二盏灯，看看第一盏会怎样。|Remove the second bulb. Watch the first.',
 ['两盏灯排在同一条路上，拿走 B，A 怎么样？|Remove B from the single path. What happens to A?','更亮|Brighter','也灭了|Goes out',1,
 '拿掉 B 会留下缺口。用线代替 B 才能让 A 重新发亮。|Removing B leaves a break. Replacing it with a wire restores the circuit.'],
 {state:1},'让 A 亮、B 不亮，保持一条完整的路。|Light A alone with a complete path.',
 p=>p.state===2,'把第二盏灯换成一段线。|Replace B with a wire.',
 '串联只有一条路。两盏相同的灯一样亮，没有谁先拿走电流。|A series circuit has one path. Identical bulbs carry the same current.',
 '两只 30 Ω 串联，电流 50 mA，每盏 75 mW。只剩一盏时电流 100 mA，功率 300 mW。亮度按功率定性显示。|Two 30 Ω bulbs draw 50 mA and dissipate 75 mW each. One draws 100 mA and dissipates 300 mW. Light is qualitative.',
 '图里替换的是一盏灯，另一盏仍在回路里。不要把这一步理解成直接连接电源两极。|One load remains in the circuit. Do not bridge a power source.')
teach('parallel','分别控制 A 和 B，看看哪里还有白点。|Switch each branch and follow the moving dots.',
 ['关掉 A，B 还会亮吗？|If A is off, will B stay on?','会|Yes','不会|No',0,
 'B 有自己的路。回到电池前，两条路会合在一起。|B has its own path. The two paths join before returning.'],
 {a:0,b:1},'先只亮 A，再只亮 B，顺序不限。|Light each lamp by itself, in either order.',
 (p,m,h)=>h.left&&h.right,'先断开一边，合上它，再断开另一边。|Open one side, reconnect it, then open the other.',
 '并联的两条支路接在同一对点上。关掉一条，另一条仍能走完一圈。|The branches share two nodes. Each has its own complete path.',
 '理想 3 V 电源下，每个闭合支路 I = 3/30 = 0.1 A。干路电流 I = IA + IB。忽略电池内阻，所以另一盏的功率不变。|At 3 V each closed 30 Ω branch draws 0.1 A. Total I = IA + IB. Ideal source, no internal loss.',
 '如果实际电源同时带两盏灯时都变暗，可能是电源端电压下降。后面会用内阻来解释。|If both dim under load, check source voltage droop in the EMF lab.')
teach('charge','先只改变时间。电流和通过的电荷量，哪一个跟着变？|Change only the duration. Does current or total charge change?',
 ['每秒通过 0.1 库仑，过了 5 秒，共通过多少电荷？|At 0.1 coulomb per second, how much passes in 5 seconds?','0.1 C','0.5 C',1,
 '电流说明每秒通过多少，电荷量是这段时间的总数。0.1 × 5 = 0.5 库仑。|Current measures charge per second. Total charge is 0.1 × 5 = 0.5 coulomb.'],
 {U:3,sec:5},'保持 3 V，调时间让 1 库仑通过观察线。|At 3 V adjust time until one coulomb passes.',
 (p,m)=>p.U===3&&near(m.q,1),'100 mA = 0.1 A，即每秒 0.1 库仑。试试 10 秒。|100 mA is 0.1 A, or 0.1 coulomb per second. Try 10 seconds.',
 '电流像路口每秒通过多少人。电压告诉我们每一份电荷能转移多少能量。电阻让电流更难通过。白点只表示流动方向，不能直接当作一个个库仑来数。|Think of people passing a gate each second. Voltage gives energy per charge. Resistance limits flow. Dots show direction, not individual coulombs.',
 '电流 I = Q/t，1 安培 A = 1 库仑 C/秒 s。电压 U = W/Q，1 伏特 V = 1 焦耳 J/库仑 C。这里用固定的 30 Ω 灯丝，稳态电流 I = U/30 Ω。|Current I = Q/t. 1 A = 1 C/s. Voltage U = W/Q. 1 V = 1 J/C. Model filament 30 Ω, steady I = U/30 Ω.',
 '在同一个回路换一个观察点，稳态时相同时间内流过的电荷量一样。灯把电能变成光和热，没有消耗掉电荷。|Move the observation point along the same loop. Equal time gives equal charge in steady state. Energy changes form without using up charge.')
teach('meters','电流表在回路中，试着把电压表移到不同位置。|Move the voltmeter while the ammeter stays in series.',
 ['100 Ω 与 200 Ω 串联接 6 V，哪只电阻的电压大？|100 Ω and 200 Ω in series at 6 V. Which has the greater drop?','100 Ω','200 Ω',1,
 '电流都是 20 mA，所以两处分别是 2 V 和 4 V，加起来等于 6 V。|The same 20 mA produces 2 V and 4 V. The drops add to 6 V.'],
 {probe:1},'在 6 V、100 Ω、200 Ω 下，依次读出三处电压。|Read all three voltages at 6 V with 100 Ω and 200 Ω.',
 (p,m,h)=>h.probes?.size===3,'先重置，分别点 R₁、R₂ 和电源。|Reset, then select R₁, R₂ and Source.',
 '电流表像在路中计数。电压表比较两个点的电势。图中细线连接电压表，理想情况下不分走电流。|An ammeter counts flow in a path. A voltmeter compares two potentials and ideally draws no current.',
 'I = U/(R₁ + R₂)，U₁ = IR₁，U₂ = IR₂。1 A = 1000 mA。理想电流表内阻为 0，电压表内阻无穷大。|I = U/(R₁ + R₂), U₁ = IR₁, U₂ = IR₂. 1 A = 1000 mA. Ideal meters: zero series and infinite parallel resistance.',
 '电流挡并在电源两端会形成低阻通路。此处只允许合适的虚拟表位。高阻电路还要考虑电压表的负载效应。|A current input across a supply is a low-resistance path. Only valid virtual positions are offered. Check voltmeter loading in high-impedance circuits.')
teach('ohm','固定一个量，看另一只滑杆怎样改变电流。|Hold one setting fixed and change the other.',
 ['电压不变，电阻加倍，电流会怎样？|At fixed voltage, double the resistance. The current…','减半|Halves','加倍|Doubles',0,
 '3 V 接 100 Ω 是 30 mA。换成 200 Ω 就是 15 mA。|3 V across 100 Ω gives 30 mA. At 200 Ω it gives 15 mA.'],
 {U:3,R:200},'保持 3 V，把电流调到 20 mA。|Set 20 mA at 3 V.',
 (p,m)=>p.U===3&&near(m.i,.02),'20 mA 是 0.020 A。用 3 ÷ 0.020 算出 150 Ω。|3 V / 0.020 A = 150 Ω.',
 '电压描述两点间每单位电荷的能量差。电阻越大，同样电压下的电流越小。图中直线越陡，电阻越小。|Voltage is an energy difference per charge. More resistance gives less current at the same voltage. A steeper I–U line means lower resistance.',
 'I = U/R，U 用伏特 V，R 用欧姆 Ω，I 用安培 A。固定温度下的欧姆元件满足正比关系。电流为零时不能用 U/I 求阻值。|I = U/R in A, V and Ω. A constant-temperature ohmic load gives a linear relation. At I = 0 do not divide by I.',
 '保留 R，记录两个非零电压下的读数，核对 U/I。LED 和升温中的灯丝通常不能用同一条直线描述。|Record two nonzero operating points at fixed R. A heating filament or LED will not generally fit the line.')
teach('network','保持两只电阻不变，只改变接法。|Keep both resistors. Change only the topology.',
 ['同一电压下，哪种接法总电流更大？|Which draws more total current at the same voltage?','串联|Series','并联|Parallel',1,
 '在 6 V 下，100 Ω 和 200 Ω 串联是 20 mA；并联是 60 + 30 = 90 mA。|At 6 V, 100 Ω and 200 Ω draw 20 mA in series or 60 + 30 = 90 mA in parallel.'],
 {conn:1},'用两个相等的电阻并联，在 6 V 下得到 60 mA 总电流。|Use equal parallel resistors to draw 60 mA at 6 V.',
 (p,m)=>p.conn===1&&p.A===p.B&&p.U===6&&near(m.i,.06),'每条支路需要 30 mA。两只都设为 200 Ω。|Each branch needs 30 mA. Set both to 200 Ω.',
 '串联时电流相同，阻值大的分得更多电压。并联时电压相同，阻值小的分得更多电流。|Series shares current. The larger R drops more voltage. Parallel shares voltage. The smaller R draws more current.',
 '串联 R合 = R₁ + R₂，U = U₁ + U₂。并联 1/R合 = 1/R₁ + 1/R₂，I = I₁ + I₂。理想连接点不积累电荷。|Series: R = R₁ + R₂, U = U₁ + U₂. Parallel: 1/R = 1/R₁ + 1/R₂, I = I₁ + I₂. No charge builds up at ideal nodes.',
 '先标记同一节点，再判断串并联。并联总电阻应小于任一支路，串联总电阻应大于任一单只。|Mark nodes before classifying the network. Parallel resistance is below either branch. Series resistance exceeds either one.')
teach('heat','时间变长时，功率和累计热量都会增加吗？|Does running longer increase both power and heat?',
 ['电阻不变，电压加倍，发热功率变成几倍？|Double voltage across a fixed resistor. Power becomes…','2 倍|2 times','4 倍|4 times',1,
 '电压和电流都加倍，二者的乘积变成四倍。|Voltage and current both double. Their product quadruples.'],
 {U:6,R:100,sec:60},'用 5 V、100 Ω，在电阻上产生 25 J 热量。|Produce 25 J at 5 V with 100 Ω.',
 (p,m)=>p.U===5&&p.R===100&&near(m.joules,25),'先算功率 0.25 W，再用 25 J ÷ 0.25 W = 100 s。|Power is 0.25 W. 25 J / 0.25 W = 100 s.',
 '功率说的是每秒转化多少能量。时间加倍，发热总量加倍，功率可以不变。|Power is energy per second. At constant power, double the time and energy doubles.',
 '纯电阻稳态 P = UI = I²R = U²/R。Q = Pt，1 W = 1 J/s，1 Wh = 3600 J。这里仅算产生的热，不算温升和散热。|Steady resistor: P = UI = I²R = U²/R. Q = Pt. 1 W = 1 J/s, 1 Wh = 3600 J. This is dissipated energy, not temperature rise.',
 '估算一个设备的耗能时要考虑工作时间和待机。元件温度还取决于热阻、环境与散热方式。|Include duty cycle and standby energy. Temperature also depends on ambient conditions and the thermal path.')
teach('led','翻转发光二极管，再用电阻限制电流。|Reverse the LED, then set its current.',
 ['5 V 电源，LED 压降 2 V，300 Ω 上有多少电流？|5 V supply, 2 V LED drop and 300 Ω. Current?','10 mA','约 16.7 mA|About 16.7 mA',0,
 '电阻两端只有 3 V。用电源的全部 5 V 计算会高估电流。|Only 3 V appears across the resistor. Using all 5 V overestimates current.'],
 {R:300},'正接，在 5 V、压降 2 V 下把电流调到 8–12 mA。|Forward bias at 5 V with a 2 V drop. Reach 8–12 mA.',
 (p,m)=>!p.rev&&p.U===5&&p.vf===2&&m.i>=.008&&m.i<=.012,'试 300 Ω。亮度和额定电流要以具体器件为准。|Try 300 Ω. Actual light output and ratings depend on the part.',
 'A 是阳极，K 是阴极。LED 主要朝一个方向导通。串联电阻承担多出来的电压，决定这个模型中的电流。|A is the anode and K the cathode. An LED conducts primarily in one direction. The resistor drops the remaining voltage and sets the current in this model.',
 '正向 I = max(0, U − Vf)/R，反向取 0，PR = I²R。忽略反向击穿、漏电、温度和真实的非线性曲线。|Forward I = max(0, U − Vf)/R. Reverse I = 0, PR = I²R. No breakdown, leakage, temperature effects or nonlinear I–V model.',
 '挑战范围仅是练习目标。工程设计应取最高电源电压、最低 Vf 和最小阻值复核电流，再核查电阻功耗。|The target is an exercise. Check maximum supply, minimum Vf, minimum R and resistor dissipation for an actual design.')


teach('wire','改变长度或粗细，用电表读数反推材料特性。|Change length or area and infer a material property.',
 ['同一种导线，长度和截面积都加倍，电阻会怎样？|Double length and area of one material. Resistance…','不变|Stays fixed','变成四倍|Quadruples',0,
 '导线加长使电阻变大，截面积加大使电阻变小，这次恰好抵消。|The length and cross-section effects cancel.'],
 {len:4,area:1},'选乙、截面积 0.5 mm²，让样品两端电压恰为 0.5 V。|Select B at 0.5 mm². Reach 0.5 V across the sample.',
 (p,m)=>p.mat===1&&p.area===.5&&near(m.v,.5),'与 1 Ω 电阻平分 1 V，样品也应为 1 Ω。乙的长度设为 5 m。|Half the voltage means equal resistance. Make B 5 m long.',
 '材料、长度和截面积一起决定电阻。把样品和已知电阻串联，用两者电压之比就能比较电阻。|Material, length and area set resistance. Compare the sample drop with the known series resistor.',
 'R = U样/I，ρ = RS/ℓ。这里用 Ω·mm²/m，乘 10⁻⁶ 转为 Ω·m。1 V 电源串联 1 Ω。样品甲乙丙为虚拟材料，温度固定。|R = Vsample/I and ρ = RA/ℓ. Multiply Ω·mm²/m by 10⁻⁶ for Ω·m. A 1 V source and 1 Ω series resistor drive virtual samples at fixed temperature.',
 '固定样品和截面积，记录多组长度与 R。直线斜率是 ρ/S。真实小电阻还容易受引线和接触电阻影响。|Record R at several lengths with the same section. Slope is ρ/A. Contact and lead resistance can distort low readings.')
teach('cell','换两次负载，记录电流和端电压。|Change the load and record two current–voltage pairs.',
 ['负载电阻减小时，电源端电压怎样变化？|Reduce load resistance. What happens to terminal voltage?', '升高|Rises','降低|Falls',1,
 '电流变大，内阻分走的电压更多。断开负载时端电压回到电动势。|Higher current increases internal drop. At open circuit the terminal voltage returns to the EMF.'],
 {R:4},'保持 E、r 不变，记下两个不同电流的读数，反求内阻。|Keep E and r fixed. Log two different currents to recover r.',
 (p,m,h)=>!!h.fit,'点「记一笔」，把负载从 10 Ω 调到 4 Ω，再记一笔。|Log once, move the load from 10 Ω to 4 Ω and log again.',
 '电池内部也有损耗。负载需要的电流越大，留给外电路的端电压就越小。|An internal loss reduces the terminal voltage more at higher current.',
 'I = E/(R+r)，U端 = E − Ir。取两组不同电流，用 r = (U₁−U₂)/(I₂−I₁)，E = U₁ + I₁r。电流用 A。|I = E/(R+r), V = E − Ir. From two points, r = (V₁−V₂)/(I₂−I₁), E = V₁ + I₁r. Use amperes.',
 'U–I 图纵截距给出 E，斜率为 −r。试着让 R = r，此时负载功率达到最大，效率只有 50%。直流线性等效不含电池老化和动态变化。|The U–I intercept is E and slope is −r. At R = r load power peaks at 50% efficiency. Static linear model, no aging or transients.')
teach('divider','看输出接上负载以后，原来的分压比还准不准。|Load the output and inspect the divider ratio.',
 ['两个 10 kΩ 分 6 V，再给下臂并一个 10 kΩ，输出是多少？|Two 10 kΩ resistors divide 6 V. Add a 10 kΩ load. Output?','2 V','3 V',0,
 '下臂等效成 5 kΩ，电压份额从一半降到三分之一。|The lower arm becomes 5 kΩ. Its share drops from one half to one third.'],
 {load:1},'保留 6 V、下臂 10 kΩ 和 10 kΩ 负载。调上臂恢复 3 V。|Use 6 V and a 10 kΩ lower arm with a 10 kΩ load. Restore 3 V.',
 (p,m)=>p.U===6&&p.B===10&&p.load===1&&near(m.v,3),'并联后下臂为 5 kΩ。上臂也设为 5 kΩ。|Match the effective lower arm. Set the top to 5 kΩ.',
 '电压表、传感器接口和下一级电路都可能取走电流。空载分压值不一定是接入后的读数。|A meter or next stage may draw current. Its input resistance changes the divider.',
 'Rb = R₂ ∥ RL，Uout = U·Rb/(R₁ + Rb)，I₁ = I₂ + IL。等效源开路电压为 U·R₂/(R₁+R₂)，源电阻 R₁ ∥ R₂。|Rb = R₂ ∥ RL, Vout = U·Rb/(R₁ + Rb), I₁ = I₂ + IL. Thévenin voltage is U·R₂/(R₁+R₂), resistance R₁ ∥ R₂.',
 '记录负载接入前后的偏差。若不能改变分压器，可考虑加高输入阻抗缓冲器，并核对输入范围和输出摆幅。|Record loading error. A high-input-impedance buffer can help if its input and output ranges allow.')
teach('plates','先选是否断开电源，再拉开极板。|Choose connected or isolated, then increase spacing.',
 ['充好电后断开，极板间距加倍，电压会怎样？|Isolate charged plates and double the gap. Voltage…','减半|Halves','加倍|Doubles',1,
 '电荷留在板上。电容减半，电压变为两倍；增加的能量来自分开极板所做的功。|Charge remains fixed. Halving capacitance doubles voltage. Mechanical work adds energy.'],
 {iso:1,gap:2},'空气近似 εᵣ = 1，保持电荷不变，让电压从 5 V 变为 15 V。|Use εᵣ = 1, fixed charge and reach 15 V from 5 V.',
 (p,m)=>p.iso&&p.er===1&&near(m.v,15),'选切断电源，再把间距设为 3 mm。|Select isolated and a 3 mm gap.',
 '电容器存储分离的电荷和电场能。接着理想电源时电压固定，切断后两块板上电荷的大小保持不变。|The electric field stores energy. A connected source fixes voltage. Isolated plates retain charge.',
 'C = ε₀εᵣS/d，Q = CU，W = CU²/2。板面积 100 cm²。每次切到断开模式，都从 εᵣ = 1、间距 1 mm、5 V 的状态重新开始。忽略边缘效应、漏电和击穿。|C = ε₀εᵣA/d, Q = CU, W = CU²/2. Area 100 cm². Isolated mode always starts at εᵣ = 1, 1 mm and 5 V. No fringing, leakage or breakdown.',
 '比较两种模式的能量变化。板上的正负号只示意极性，数量不表示电荷量。面板只给静态终值。|Compare energy in each mode. Signs show polarity only. Values are static end points.')
teach('gen','让线圈快一点，比较波形的峰值和周期。|Spin the coil faster. Compare peak and period.',
 ['每秒转数加倍，线圈匝数不变，峰值电压会怎样？|Double rotation speed at fixed turns. Peak voltage…','加倍|Doubles','不变|Unchanged',0,
 '磁通量变化更快，每周时间减半，电动势峰值加倍。|Flux changes faster. Period halves and peak EMF doubles.'],
 {f:10},'保持 50 匝，让周期等于 0.1 s。|Keep 50 turns and reach a 0.1 s period.',
 (p,m)=>p.N===50&&near(m.period,.1),'周期是频率的倒数。每秒转 10 圈。|Period is the reciprocal of frequency. Use 10 turns per second.',
 '磁场从 N 指向 S。箭头表示线圈平面的法线。法线和磁场平行时磁通最大，此刻变化率为零，感应电压为零。|The field runs from N to S. The arrow is the coil normal. At maximum flux the rate of change and induced voltage vanish.',
 '单匝 Φ = BS cos(ωt)，e = −N dΦ/dt = NBSω sin(ωt)。B = 0.2 T，S = 0.01 m²，ω = 2πf。纯阻 100 Ω，忽略线圈阻抗与反作用。|Flux per turn Φ = BA cos(ωt), e = N B A ω sin(ωt). B = 0.2 T, A = 0.01 m², ω = 2πf. Resistive 100 Ω load, no winding impedance or back reaction.',
 '正弦有效值等于峰值除以 √2，与产生相同平均热功率的直流值相等。不要把峰值直接带入平均功率公式。|Sine RMS equals peak divided by √2. It matches the DC heating effect. Use RMS for average resistive power.')
teach('xfmr','改变次级匝数，看两边的电压和电流。|Change the secondary turns and compare both sides.',
 ['理想变压器把电压加倍，输入输出功率有什么关系？|An ideal transformer doubles voltage. How does output power compare with input?', '也是两倍|Twice as large','相等|Equal',1,
 '同一次工作时，升高的电压对应较小的次级电流。比较不同匝数时，固定负载要求的输入功率也会变。|At the same operating point a voltage step-up pairs with lower secondary current. Changing turns at fixed load also changes input power.'],
 {N:200},'初级 100 匝、6 V 有效值，得到次级 9 V 有效值。|From 100 turns and 6 V RMS obtain 9 V RMS.',
 (p,m)=>near(m.v,9),'次级匝数为初级的 1.5 倍，取 150 匝。|Use 1.5 times as many turns, or 150.',
 '两侧回路各自闭合，变化的磁通传递能量。白点不会从初级穿过磁芯跑到次级。|Each winding has its own path. A changing flux transfers energy without charges crossing the core.',
 'U₂/U₁ = N₂/N₁ = I₁/I₂。50 Hz 正弦，纯阻负载，U₁I₁ = U₂I₂。忽略铜损、漏感、铁损及励磁电流。|U₂/U₁ = N₂/N₁ = I₁/I₂. 50 Hz resistive load, U₁I₁ = U₂I₂. No copper, leakage, core or magnetizing losses.',
 '绕组分开不能证明绝缘符合任何要求。仿真只用理想交流源，不含实际绝缘、温升或磁饱和模型。|Separate winding symbols establish no insulation rating. No real insulation, temperature rise or saturation is modeled.')
teach('sensor','升温时，电阻、电压和数字读数往哪个方向走？|Raise temperature and compare resistance, voltage and code.',
 ['负温度系数热敏电阻接在分压器下臂，升温后输出怎样？|An NTC forms the lower divider arm. Heating makes voltage…','降低|Fall','升高|Rise',0,
 '热敏电阻变小，所占的电压份额也变小。如果上下交换，变化方向会反过来。|NTC resistance falls, reducing its voltage share. Swapping the arms reverses the trend.'],
 {temp:50},'用 10 kΩ 上拉，找到输出首次低于 1 V 的整数温度。|With a 10 kΩ pull-up find the first whole degree below 1 V.',
 (p,m)=>p.R===10&&m.v<1&&3.3*ntc(p.temp-1)/(ntc(p.temp-1)+10000)>=1,'在 45 °C 附近逐度调整，比较相邻两次。|Step one degree at a time around 45 °C.',
 '热敏电阻把温度变化变成阻值变化。上拉电阻再把这个变化转为电压，方便测量。|The thermistor converts temperature to resistance. The pull-up turns that into voltage.',
 'RT = 10 kΩ × exp[3950 K × (1/T − 1/298.15 K)]，T 用开尔文，V = 3.3 RT/(R+RT)。10 位理想转换，参考 3.3 V。|RT = 10 kΩ × exp[3950 K × (1/T − 1/298.15 K)] with T in kelvin. V = 3.3 RT/(R+RT). Ideal 10-bit ADC at 3.3 V.',
 '25 °C 与 10 kΩ 上拉时应读到半量程。实际还会有自热、热惯性、材料公差与安装位置影响。这里使用合成参数，不测人体。|At 25 °C with a 10 kΩ pull-up expect midscale. Real factors include self-heating, thermal lag, tolerance and location. Synthetic sensor only.')


teach('rect','切换半波和全桥，追踪负半周的回路。|Trace the negative half-cycle in both rectifiers.',
 ['输入峰值 5 V，每只管压降 0.6 V，全桥输出峰值多大？|5 V peak, 0.6 V per diode. Full bridge peak?','4.4 V','3.8 V',1,
 '全桥每次有两只二极管串在通路上。负半周也有输出，但峰值要扣掉两次压降。|Each active path uses two diodes. Both half-cycles contribute, less two drops.'],
 {full:1},'采用全桥，让 100 Ω 负载上的峰值达到 4 V。|Use the bridge for a 4 V peak across 100 Ω.',
 (p,m)=>p.full&&near(m.peak,4),'输入峰值设为 4 + 2 × 0.6 = 5.2 V。|Set peak input to 4 + 2 × 0.6 = 5.2 V.',
 '半波电路只利用一个方向。全桥在每次换向时更换导通的两只管，让负载中的电流方向不变。|Half-wave uses one polarity. In a bridge a different pair conducts each way, keeping load current unidirectional.',
 '半波 uo = max(0, ui − 0.6 V)。全桥 uo = max(0, abs(ui) − 1.2 V)。正输入定义为 A 相对 B 为正。纯电阻，未加储能电容。|Half-wave vo = max(0, vi − 0.6 V). Bridge vo = max(0, abs(vi) − 1.2 V). A positive input means A above B. Resistive load with no reservoir capacitor.',
 '整流只改变方向，仍有脉动。比较 50 Hz 输入的两种输出，每秒脉动次数分别为 50 和 100，前提是峰值足以导通。|Rectification still leaves ripple. At 50 Hz the pulse rates are 50 and 100 per second when the peak exceeds the drops.')
teach('rlc','从谐振点两边靠近，比较电流与相位。|Approach resonance from either side. Watch phase and current.',
 ['固定 R 和 1 V 峰值输入，串联谐振时电流如何？|Fixed R and 1 V peak. At series resonance the current is…','最大|Largest','为零|Zero',0,
 '电感、电容的电抗相互抵消，剩下 R。电流和电源电压同相。|Opposing reactances cancel, leaving R. Current and source voltage are in phase.'],
 {X:0},'把频率调到谐振，并使电流峰值为 20 mA。|Reach resonance with a 20 mA peak.',
 (p,m)=>p.X===0&&near(m.peak,.02),'选 f₀，再调到 50 Ω。谐振时 Ipk = 1 V/R。|Choose f₀, then 50 Ω. Ipk = 1 V/R at resonance.',
 '电感和电容分别储存磁场能和电场能。谐振时它们的端电压可以很高，串联总和却能抵消。|Magnetic and electric energy alternate. At resonance large individual reactive voltages can cancel in the series sum.',
 'f₀ = 1/(2π√LC)，Z = R + j(ωL − 1/ωC)，Ipk = Vpk/abs(Z)。电流相位取阻抗相角的负值。Q = ω₀L/R。理想正弦稳态。|f₀ = 1/(2π√LC), Z = R + j(ωL − 1/ωC), Ipk = Vpk/abs(Z). Current phase is minus the impedance angle. Q = ω₀L/R. Ideal sine steady state.',
 '减小 R 会增加峰值并收窄带宽。实际线圈电阻、电容 ESR 和源阻抗也提供阻尼，不能忽略它们来估算元件应力。|Lower R raises and narrows the peak. Real winding, ESR and source losses add damping.')
teach('bridge','两个分压点相减，看微小阻值变化怎样显现。|Subtract divider voltages to expose a small change.',
 ['右下电阻增大，左减右的差值怎样变化？|Raise the lower-right resistor. Left minus right becomes…','正值|Positive','负值|Negative',1,
 '右侧中点电压升高。用左边减右边，差值为负。|The right midpoint rises. Left minus right is negative.'],
 {B:10.5},'把右下臂保持在 10.2 kΩ，调右上臂使桥平衡。|Keep the lower right at 10.2 kΩ. Balance the bridge.',
 (p,m)=>p.B===10.2&&near(m.v,0),'左右两组分压比应相同。试把 R₃ 也调为 10.2 kΩ。|Match the two ratios. Try R₃ = 10.2 kΩ.',
 '电桥比较两边的比例。零读数只意味着两个中点电势一样，各自的支路仍有电流。|A null means equal midpoint potentials. Both divider currents can still flow.',
 'ΔV = 3.3 × [R₂/(R₁+R₂) − R₄/(R₃+R₄)] V，R₁ = R₂ = 10 kΩ。电压表输入阻抗取无穷大。|ΔV = 3.3 × [R₂/(R₁+R₂) − R₄/(R₃+R₄)] V. R₁ = R₂ = 10 kΩ. Infinite meter input resistance.',
 '把 R₄ 改动 0.01 kΩ，比较差分值和两个中点的绝对电压。后级放大器必须同时容纳共模与差模范围。|Step R₄ by 0.01 kΩ. Compare the difference and absolute midpoint values. Check both common-mode range and differential span.')
teach('amp','提高反馈电阻，看看输出还能不能跟上。|Raise feedback resistance and watch for clipping.',
 ['增益设为 5，输入 1 V，理想限幅为 3.3 V，能输出 5 V 吗？|Gain 5, input 1 V, clamp at 3.3 V. Can output reach 5 V?','不能|No','可以|Yes',0,
 '线性公式要求 5 V，超过了本模型的输出范围。饱和后正负输入端的电势不再近似相等。|The linear prediction is 5 V. Beyond the rail the input potentials are no longer equal.'],
 {U:1,B:40},'固定输入 0.5 V、Rg = 10 kΩ，得到未削顶的 2.5 V。|Obtain 2.5 V without clipping at 0.5 V input and 10 kΩ Rg.',
 (p,m)=>p.U===.5&&p.A===10&&!m.sat&&near(m.out,2.5),'需要 5 倍增益。Rf 设为 Rg 的 4 倍。|For gain 5 choose Rf = 4 Rg.',
 '输出经过两个电阻分出一小部分送回负端。在线性区，负反馈让它追随正端输入。|A divider feeds part of the output back to the negative input, which follows the positive input in the linear region.',
 'G = 1 + Rf/Rg，Vout = min(3.3 V, G·Vin)。理想输入无电流，白点只显示反馈分压支路。供电回路省略，输入非负。|G = 1 + Rf/Rg, Vout = min(3.3 V, G·Vin). Ideal inputs draw no current. Only feedback current is shown. Supply paths omitted, nonnegative input.',
 '实际器件要复核输入共模、输出摆幅、负载、失调与增益带宽。这里的 0–3.3 V 是理想边界。|Check common-mode range, output swing, loading, offset and gain bandwidth. The rails here are ideal limits.')
teach('mos','控制栅极，再比较开关本身和负载的功耗。|Drive the gate and compare switch and load losses.',
 ['开关断开时，漏源电压一定是零吗？|Is drain–source voltage zero when the switch is off?','是|Yes','不是|No',1,
 '关断时电流近似为零，负载上几乎没有压降，电源电压落在开关两端。|Off current is negligible. The load drops no voltage, leaving supply voltage across the switch.'],
 {gate:0},'负载 20 Ω，充分导通，把开关损耗降到 10 mW 以下。|Fully on with 20 Ω load. Reduce switch loss below 10 mW.',
 (p,m)=>p.gate&&p.R===20&&m.power<.01,'把导通电阻调至 0.1 Ω。关断不算完成任务。|Use 0.1 Ω on-resistance. The load must remain on.',
 '栅源电压控制导通。开关导通后仍有电阻，电流大时这点电阻也会发热。|Gate-to-source voltage controls conduction. A real on-state resistance dissipates heat.',
 '仅模拟低侧 N 沟道开关的两个静态端点。导通 I = 5/(R+Ron)，P = I²Ron。忽略栅电荷、体二极管与切换过程。|Static endpoints of a low-side N-channel switch. On: I = 5/(R+Ron), P = I²Ron. Gate charge, body diode and switching transients omitted.',
 '达到门槛电压并不代表充分导通。应按指定驱动电压与温度核对导通电阻。简图只强调 D、G、S 的位置。|Threshold does not guarantee full enhancement. Check resistance at the specified drive and temperature. The symbol is simplified.')
teach('adc','改采样率，再改位数，分清两种失真。|Change sample rate, then bit depth. Compare the two errors.',
 ['7 Hz 余弦每秒采 10 次，看起来像几 Hz？|Sample a 7 Hz cosine at 10 samples/s. Apparent frequency?','3 Hz','7 Hz',0,
 '每秒采 10 次时，7 Hz 与 3 Hz 余弦在采样时刻完全重合。增加位数无法区分它们。|At 10 Sa/s the samples of the 7 Hz and 3 Hz cosines coincide. More bits cannot distinguish them.'],
 {f:7,fs:10},'保留 7 Hz，避免折叠，并让每一格小于 4 mV。|Keep 7 Hz, avoid aliasing and make each step smaller than 4 mV.',
 (p,m)=>p.f===7&&p.fs>14&&m.step<.004,'采样率高于 14 Sa/s，至少 10 位。试 30 Sa/s 和 10 位。|Above 14 Sa/s and at least 10 bits. Try 30 Sa/s and 10 bits.',
 '采样率决定什么时候看，位数决定电压分得多细。蓝线是输入，绿色圆点是每次读数对应的电压格中心。|Rate sets when to look. Bit depth sets voltage granularity. Blue is input, green dots are sampled bin centers.',
 '输入 1.65 + 1.5 cos(2πft) V。LSB = 3.3/2ᴺ V，码值向下取整并限幅。折叠频率为 f 与最近采样率整数倍之差的绝对值。|Input 1.65 + 1.5 cos(2πft) V. LSB = 3.3/2ᴺ V. Floor and saturate the code. Alias frequency is the distance to the nearest multiple of the sample rate.',
 '实际还要留出滤波器过渡带，采样前限制带宽。图中绿色阶梯代表保持上次读数，不是对原波形的精确重建。|Allow analog filter transition width before sampling. The green staircase holds the last sample, without bandlimited reconstruction.')
teach('logic','按 A 和 B，寻找能点亮输出的组合。|Tap A and B. Find which inputs light the output.',
 ['与门一个输入为 0，另一个为 1，结果是多少？|One AND input is 0, the other 1. Result?','1','0',1,
 '与门要求两个条件都满足。或门只需要满足其中一个。与非门把与门结果反过来。|AND needs both. OR needs either. NAND inverts AND.'],
 {kind:0,a:1,b:0},'选与非门，找出唯一让 Y 为 0 的组合。|Choose NAND and find the only inputs giving zero.',
 (p,m)=>p.kind===2&&!m.on,'两个输入都设为 1，再看与非门的输出。|Set both inputs to 1 and inspect NAND.',
 '把“传感器有效”和“温度高”看成两个条件。用与门就能表达两个条件同时成立才发出指示。|“Sensor valid” and “temperature high” are two conditions. AND requires both.',
 'AND 为 A∧B，OR 为 A∨B，NAND 为 ¬(A∧B)。这里 0 和 1 只代表逻辑状态。输出灯是读数标志，省略供电与驱动。|AND = A∧B, OR = A∨B, NAND = ¬(A∧B). Logic levels only. The lamp indicates state. Physical supply and drive are omitted.',
 '核对所有四种组合，特别是输入无效的情况。实际电路还要核查逻辑电平、驱动能力和上电状态。|Check all four input combinations, invalid inputs, logic levels, drive capability and power-up behavior.')


const extras=[
 ['拖动时间，看看电压升高时电流为什么会变小。|Scrub time. Why does current fall as voltage rises?',
 {R:2,C:100,off:0,_u:.1},'设总时间常数为 200 µs，在充电 1τ 处暂停。|Set a 200 µs time constant and pause at 1τ.',
 (p,m,h,u)=>!p.off&&near(m.tau,.0002)&&Math.abs(u-.2)<.001,
 'R 取 2 kΩ，C 取 100 nF，再点 1τ。|Use 2 kΩ, 100 nF and select 1τ.'],
 ['把频率从低移到高，比较波形和增益曲线。|Sweep from low to high. Compare waveform and gain.',
 {X:0,_u:.1875},'保持 R = 1 kΩ，令 fc 约为 796 Hz，在 10 fc 处观察。|At 1 kΩ set fc near 796 Hz. Inspect at 10 fc.',
 (p,m)=>p.R===1&&Math.abs(m.fc-796)<1&&p.X===1,
 'C 调到 200 nF，再选 10 fc。|Use 200 nF and select 10 fc.'],
 ['把两根线一起包围，观察橙色的代数和。|Enclose both wires and read the orange sum.',
 {D:10,M:5,_u:.125},'保留 10 mA 差模，让双线代数和峰值等于 6 mA。|Keep 10 mA DM and obtain a 6 mA summed peak.',
 p=>p.D===10&&p.M===3,'每线共模设为 3 mA。|Set each wire’s CM current to 3 mA.'],
 ['电流为零时，两端的电压也为零吗？|Is voltage zero at zero current?',
 {A:.1,F:1,L:50,_u:0},'保持 0.1 A、1 MHz，令非零电感的压降峰值小于 5 mV。|At 0.1 A and 1 MHz keep a nonzero L below 5 mV peak.',
 (p,m)=>p.A===.1&&p.F===1&&p.L>0&&m.peak<.005,
 '尝试 5 nH。压降峰值约为 3.142 mV。|Try 5 nH for about 3.142 mV peak.'],
 ['无法直接接触的两块导体，也有交流路径吗？|Can separated conductors couple AC?',
 {P:20,F:1,_u:0},'把频率设成 2 MHz，使电流峰值落在 0.30–0.33 mA。|At 2 MHz obtain 0.30–0.33 mA peak.',
 (p,m)=>p.F===2&&m.peak>=.30&&m.peak<=.33,
 '试 5 pF。频率翻倍时，保持电流需要把电容减半。|Try 5 pF. Double f and halve C to preserve peak current.']
]
legacyIds.forEach((id,i)=>{
 const cn=lessons[i],eng=en[i],pair=j=>[cn[j],eng[j]]
 const q=cn[0].split('|'),eq=eng[0].split('|'),qpair=j=>[q[j],eq[j]]
 const [prompt,example,goal,pass,hint]=extras[i]
 teach(id,prompt,[qpair(0),qpair(1),qpair(2),[1,0,1,0,1][i],qpair(3)],example,goal,pass,hint,pair(3),pair(4),pair(6))
 Object.assign(labs[id],{connection:pair(1),method:pair(2),limits:pair(5)})
})
teach('project','为模拟设备机箱设计温升指示。先满足三项约束，再复核四种工况。|Design an enclosure indicator. Meet three checks, then verify four cases.',
 ['探头短路时 ADC 读到 0，可直接判为高温吗？|A shorted probe reads zero. Is that enough to infer overheating?','可以|Yes','先查故障|Check for a fault',1,
 '极端读数也可能来自故障。这里先报告探头异常，抑制普通温升指示。|Extreme codes can mean a fault. The simulated fault flag takes priority over the temperature indication.'],
 {event:3},'三项均达标后，依次查看 25 °C、50 °C、开路、短路，并保留同一设计。|Pass three checks, then inspect 25 °C, 50 °C, open and short on one design.',
 (p,m,h)=>m.checks.every(Boolean)&&h.cases?.size===4,
 '一组可行解为 10 kΩ、码上限 350、4.7 µF、330 Ω。再切换四个工况。|One option: 10 kΩ, code 350, 4.7 µF, 330 Ω. Inspect all four cases.',
 '把热敏电阻放在下臂。温度升高时电压变低。理想缓冲器隔开分压器和 RC 滤波器。数字逻辑先查探头，再决定是否点亮 LED。|A lower-arm NTC produces lower voltage when hot. An ideal buffer isolates the divider from the RC filter. Logic checks probe faults before driving the LED.',
 '3.3 V 供电与参考。RT = 10 kΩ·exp[3950(1/T−1/298.15)]，T 用 K。10 位 ADC 向下取整。正常码 ≤ 设定上限时亮。码 ≤ 5 或 ≥ 1018 报故障。RC 为 10 kΩ 串联、C 对参考端并联。|3.3 V source and reference. RT = 10 kΩ·exp[3950(1/T−1/298.15)] with T in K. Floor 10-bit codes. Valid codes at or below the setpoint light the LED. ≤ 5 or ≥ 1018 flags a fault. RC: series 10 kΩ with shunt C.',
 '所有指标均为自设练习条件。端点工况不能覆盖间歇故障、漂移或全部异常。真实医疗硬件还需独立开展风险管理、失效分析、安规和 EMC 验证。|All targets are fictional. Endpoints miss intermittent faults and drift. Medical hardware requires independent risk, failure, electrical safety and EMC evaluation.')

