
// Place each part in an example where its role can be inspected.
const parts={}
function item(key,name,lesson,role,tryIt){
 parts[key]={name,lesson,role,tryIt}
}
item('cell','电池与直流电源|Cell & DC supply','cell',
 '把其他形式的能量转为电能，在正负端之间维持电势差。闭合回路中的电流由电源和负载共同决定。|Supplies electrical energy and maintains a potential difference. The source and load together set current.',
 '增加负载电流，看内阻怎样拉低端电压。|Raise current and inspect terminal voltage drop.')
item('switch','开关|Switch','loop',
 '合上时接通路径，打开时留下缺口。装在单一回路的任何一段都可以控制这一圈。|A closed switch joins a path. An open switch breaks it. Anywhere in one series loop controls it all.',
 '让开关合上，只断开下面的线。|Close the switch but break the return wire.')
item('lamp','小灯泡|Bulb','series',
 '灯丝利用电流的热效应发光。这里亮度只表示用电功率的相对变化。|The hot filament radiates light. Brightness here indicates relative electrical power.',
 '把第二盏换成线，观察第一盏。|Replace the second bulb with wire.')
item('wire','导线|Wire','wire',
 '连接两个点，让电荷移动。理想图中同一根连续导线两端等电势。真实导线有电阻和电感。|Connects points. An ideal wire is equipotential. Real wires have resistance and inductance.',
 '加倍长度而不改变截面积。|Double length at fixed cross-section.')
item('resistor','电阻器|Resistor','ohm',
 '用确定的电阻限制电流，也可以用两个电阻分配电压。电流通过时会发热。|Limits current and can form a divider with another resistor. Dissipates electrical energy as heat.',
 '固定电压，把阻值加倍。|At fixed voltage double R.')
item('junction','连接点|Junction','parallel',
 '带实心点的交汇处表示导线相连。稳态时流进来的电流总和等于流出去的总和。|A solid dot marks a connected junction. Incoming and outgoing currents balance.',
 '断开一条支路，看干路和另一条支路。|Open a branch and follow the remaining path.')
item('ammeter','电流表 A|Ammeter','meters',
 '串进要测的支路，读出每秒通过的电荷量。理想电流表电阻为零。|Placed in series, it measures charge per second. Ideal series resistance is zero.',
 '切换电压表位置，比较电流表读数。|Move the ideal voltmeter and compare current.')
item('voltmeter','电压表 V|Voltmeter','meters',
 '并接在两点之间，读出电势差。理想电压表不分流，实际输入阻抗有限。|Connected across two points, it reads potential difference. An ideal voltmeter draws no current.',
 '比较两段电压之和与电源电压。|Compare summed drops to the supply.')
item('rheostat','滑动变阻器|Rheostat','ohm',
 '通过滑片改变接入的电阻段长度。实验里的 R 滑杆模拟选取不同阻值。|A wiper changes the active length of resistive material. The R slider emulates adjustable resistance.',
 '调 R，看 I–U 直线斜率。|Change R and watch the I–U slope.')
item('load','负载|Load','divider',
 '从上一级取电的部分。可以是一盏灯，也可以是后面的测量电路。Z 表示等效阻抗。|Anything drawing power or signal current from an upstream circuit. Z denotes equivalent impedance.',
 '比较 10 kΩ 和 2 kΩ 的负载。|Compare 10 kΩ and 2 kΩ loads.')
item('led','发光二极管 LED|LED','led',
 '有方向的指示元件。正向有合适电流时发光。普通 LED 需要限制电流。符号外侧小箭头表示发光。|A directional light source. Forward current creates light. The outward arrows represent light, not current.',
 '翻转方向，再改变限流电阻。|Reverse polarity, then change the limiting resistor.')
item('diode','二极管|Diode','rect',
 '主要允许电流从阳极流向阴极。符号的横挡线标示阴极。真实导通压降随电流和温度变化。|Current flows chiefly from anode to cathode. The bar marks the cathode. Forward drop varies with current and temperature.',
 '观察负半周还有没有电流。|Inspect the negative half-cycle.')
item('cap','电容器 C|Capacitor','rc',
 '两块导体隔着绝缘层，在电场中储能。电容值越大，改变同样多电压所需的电荷越多。|Stores energy in an electric field. More capacitance needs more charge for the same voltage change.',
 '把 C 加倍，比较 1τ 对应的时间。|Double C and compare the time for 1τ.')
item('generator','交流发电机|Generator','gen',
 '把机械能转换成电能。线圈穿过的磁通发生变化就会产生感应电动势。|Converts mechanical energy to electrical energy by changing the flux linked by a coil.',
 '让磁通变化更快。|Change flux more rapidly.')
item('ac','正弦交流源|Sine source','xfmr',
 '提供周期性换向的电压。pk 是峰值，有效值 RMS 用于比较等效发热。|Supplies alternating voltage. Peak and RMS are different measures, with RMS relating to heating.',
 '对比瞬时电压和有效值。|Compare instantaneous and RMS values.')
item('coil','电感线圈 L|Inductor','rlc',
 '在磁场中储能。改变电流需要电压，电流变化得越快，相同电感两端的电压越大。|Stores energy in a magnetic field. A faster current change needs more voltage across the same inductance.',
 '调 L，观察谐振点。|Change L and watch resonance.')
item('xfmr','变压器|Transformer','xfmr',
 '两组绕组共享变化的磁通。通过匝数比改变交流电压和电流。|Windings coupled by a varying flux transform AC voltage and current through their turns ratio.',
 '把次级调到初级匝数的两倍。|Double secondary turns relative to the primary.')
item('ntc','热敏电阻 NTC|NTC thermistor','sensor',
 '负温度系数电阻，升温时阻值减小。与固定电阻搭配可以把温度变成电压。|Resistance decreases with temperature. A divider turns this into a voltage.',
 '升温时留意分压点。|Heat the virtual NTC and inspect its voltage.')
item('adc','模数转换器 ADC|ADC','adc',
 '在规定时刻量取输入电压，并用有限位数把它编码。参考电压决定每一格代表多少伏。|Samples voltage and assigns a finite digital code. The reference sets the voltage represented by a step.',
 '保持采样率，把位数从 2 调到 10。|Raise resolution from 2 to 10 bits at fixed rate.')
item('bridgeD','整流桥|Diode bridge','rect',
 '四只二极管两两轮流导通，把交流的两个半周送到同一方向的负载。|Alternating pairs of four diodes steer both half-cycles through a load in the same direction.',
 '全桥模式下追踪 A 到 B，再追踪 B 到 A。|In full bridge mode trace A to B and B to A.')
item('bridge','惠斯通电桥|Wheatstone bridge','bridge',
 '两个分压器并列，比较中间节点的电势，可把微小阻值变化变成差分电压。|Compares the midpoints of two dividers to turn resistance changes into a differential voltage.',
 '调两个右臂阻值，让表读零。|Adjust the right arms for a null.')
item('opamp','运算放大器|Operational amplifier','amp',
 '放大两输入端之间的差，结合反馈网络可设定闭环增益。缓冲电路能减小后级对前级的负载影响。|Amplifies an input difference. Feedback sets closed-loop gain. Buffering reduces loading of an earlier stage.',
 '提高增益直到削顶。|Raise gain until clipping.')
item('reference','参考端与地|Reference node','return',
 '给电压选一个比较的起点。标为零伏的电路参考点不一定和大地或保护接地相连。|Defines a voltage reference. Signal ground need not be earth or protective earth.',
 '增大回流电感，观察参考点之间的差值。|Increase L and inspect reference shifts.')
item('mos','场效应管 MOSFET|MOSFET','mos',
 '栅源电压控制漏源通道。低侧开关串在负载与回路参考端之间。这里用简化三端图表示。|Gate-to-source voltage controls a channel between drain and source. This low-side switch uses a simplified three-terminal drawing.',
 '比较关断电压和导通损耗。|Compare off voltage and on loss.')
item('clock','采样时钟|Sample clock','adc',
 '告诉转换器何时取样。采样间隔等于采样频率的倒数。|Sets sampling instants. Period is the reciprocal of the rate.',
 '比较 10 与 30 Sa/s。|Compare 10 and 30 Sa/s.')
item('logic','逻辑门|Logic gate','logic',
 '把一个或多个逻辑条件变成输出状态。与、或、与非表示不同的判断规则。|Combines logic states into a result. AND, OR and NAND follow different truth tables.',
 '试遍四种输入组合。|Try every input combination.')
item('port','源端与终端|Source & load ports','modes',
 '把一整段激励或负载电路压缩成一个接口。双线外的机壳和环境也可能参与回流。|Represents the drive or load by its interface. The chassis or environment can also carry return current.',
 '切到共模，寻找外部路径。|Find the external path in CM mode.')
item('current','理想电流源|Ideal current source','return',
 '按设定施加电流，理想情况下能提供维持该电流所需的电压。真实电流源有输出电压范围。|Prescribes current. A real source has a limited compliance voltage.',
 '固定电流幅值，改变频率。|Hold current amplitude and vary frequency.')
item('parasitic','寄生电容|Stray capacitance','stray',
 '相邻导体间即使没有装电容器，也可能通过变化的电场耦合电流。|An unintended electric field between conductors can couple current without an installed capacitor.',
 '改变 pF 量级的电容，看峰值。|Change a few picofarads and inspect the peak.')
const partName=k=>t(parts[k].name)

