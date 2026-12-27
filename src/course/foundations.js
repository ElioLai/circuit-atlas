const lessons=[
[
'电阻加倍，在原来的 100 µs 时刻，充电电压会怎样？|升高|降低|原来为 3.161 V。R 从 1 增至 2 kΩ，C 保持 100 nF，τ 变成 200 µs。同一时刻只走完半个 τ，电压约 1.967 V。最终仍趋向 5 V。',
'左侧为理想电压源，上方 R 限流，右侧 C 储能。沿上边向右定义正电流。放电从 5 V 开始，把源置零相当于短接，电流反向。',
'拖时间到 0.2、1、5 τ，比较电流和 Vc。白点表示约定电流，电子漂移方向相反。每次重播重新初始化，忽略开关过渡。',
'电容两端电压逐渐接近电源，电阻上剩下的电压越来越小，电流也随之变小。',
'由 i = C dVc/dt = (Vs − Vc)/R 得 Vc = Vs + (V₀ − Vs)exp(−t/RC)。τ = RC，Ω·F = s。充电 V₀ = 0，放电 V₀ = 5 V。',
'SMU Worksheet 7 的 RC 阶跃模型。忽略漏电、ESR 和源内阻。电容介质中对应位移电流，白点不代表自由电荷穿过绝缘层。',
'若实测上升更慢，先核算源内阻与负载，再用最终变化量的 63.2% 定位 τ。记录 R、C 容差与探头输入电容，单独改变一个因素复核。'],
[
'截止频率处，5 V 峰值输入对应多大的输出峰值？|约 3.54 V|2.50 V|幅度是 1/√2，功率比在相同阻抗下才是 1/2。切回时域看 45° 滞后。',
'源给出 5 V 峰值正弦，R 串联，取 C 两端电压。无额外负载。上边向右为正。',
'切换 0.1、1、10 倍 fc。滑杆按对数调频，改 R 或 C 会保持频率比。频域光标跟随频率，时间滑杆只改变瞬时状态。',
'变化越快，电容电压越难跟上，更多输入电压落在电阻上。',
'H = 1/(1+jωRC)，fc = 1/(2πRC)，ω = 2πf。增益为 20 log₁₀|H| dB，相位为 −atan(ωRC)。i = C dVc/dt。',
'W&L RC filters 图 1 的一阶拓扑，按复阻抗分压推导。正弦稳态，无启动瞬态。实际电容自谐振附近不能沿用理想模型。',
'对比 fc 与 10 fc，记录实际 Hz 和幅相。若带宽偏低，先加入探头电容估算，再复核负载并联对直流增益的影响。'],
[
'差模 10 mA 叠加每线共模 5 mA，同时套住两线会看到多少峰值？|零|10 mA|两线系数为 +15 和 −5 mA，和为 10 mA。外部路径承担回流。只夹一根无法分离两种模式。',
'S 是等效激励端，Z 是终端。两线都以向右为正，橙线向左为正。箭头是参考方向，白点才是瞬时方向。I₂ 系数可为负。',
'依次选差模、共模、叠加。在 T/4 暂停，代数相加蓝绿读数，核对橙线。灰色段只表示端口连接。',
'一去一回的部分相互抵消。同向部分经机壳、参考面或寄生电容等其他路径返回。',
'i₁ = (Iᴄ + Iᴅ)sin ωt，i₂ = (Iᴄ − Iᴅ)sin ωt。Σ = 2Iᴄ sin ωt。这里 Iᴄ 是每线共模峰值，两种激励同相。',
'ADI Understanding Common-Mode Signals 的双线与外部回路概念。以电流守恒分解指定电流，未求解阻抗，也未预测辐射。多条外部支路合并成一条。',
'明确探头包围哪些导体，若把外部回流也包入，总和可再次抵消。记录频点、参考方向与探头带宽。不同相位时改用复相量。'],
[
'固定 0.1 A、1 MHz，回流电感从 5 增到 50 nH，压降峰值如何变化？|变为 10 倍|不变|从 3.142 mV 增至 31.42 mV。电流过零时斜率最大，压降峰值也在这里。',
'理想电流源穿过负载 Z，沿底边从右向左返回。灰线为高阻测量，ΔV 取电感右端减左端。',
'在相同激励下比较短回流与绕行。两个按钮只是假设电感值，图形尺寸不参与计算。',
'共用回流的一小段电感会把快速变化的电流转成参考端之间的电压差。',
'i = Ipk sin ωt，ΔV = L di/dt = ωLIpk cos ωt。H·A/s = V。频率加倍，固定电流下压降也加倍。',
'ADI MT-031 的共享回流阻抗示例。此处仅保留集总电感，忽略电阻、互感及分布效应，路径长度不能直接换算电感。',
'对比敏感节点与源端的局部参考，记录回路面积与回流连续性。复核带宽和探测环路，区分公共阻抗耦合与磁场拾取。'],
[
'保持 5 V 峰值、1 MHz，寄生电容从 2 增至 20 pF 会怎样？|电流不变|电流增至 10 倍|峰值从 62.83 µA 增至 628.3 µA。绝缘隔断直流，快速变化的电场仍可耦合交流。',
'左端给出相对参考面的电压。Cₚ 是导体到参考面的等效电容，底边代表理想回流。上边向右为正。',
'在 0 和 T/4 比较电流，再改变 Cₚ 或频率。Cₚ = 0 时这条支路不再传递电流。',
'两块导体即使互不接触，变化的电场也会引起两边电荷重新分布。',
'i = Cₚ dv/dt = 2πf Cₚ Vpk cos ωt，F·V/s = A。此处电压直接施加于电容，电流超前 90°。',
'ADI 隔离传输文章关于隔离栅电容的讨论。这里只算一条位移电流路径，不含实际回流阻抗、谐振与其他并行路径。',
'比较改变重叠面积前后的等效电容与源波形。若模型不符，先检查跨电容的实际电压、边沿频谱与回流路径。此模型不能给出合规结论。']
]
const en=[
['Double R at 100 µs. What happens to charging voltage?|Higher|Lower|At 100 nF, changing 1 to 2 kΩ doubles τ. At 100 µs the voltage drops from 3.161 to 1.967 V. Both approach 5 V.','Source at left, series resistor above, capacitor at right. Positive current goes right along the top. Discharge starts at 5 V with the source shorted.','Compare 0.2, 1 and 5 τ. Dots show conventional current, opposite to electron drift. Each replay resets initial conditions.','Less voltage remains across R as C charges, so current falls.','i = C dVc/dt = (Vs − Vc)/R. Vc = Vs + (V₀ − Vs)exp(−t/RC). Ω·F = s. V₀ is 0 or 5 V.','SMU Worksheet 7. Ideal step, no leakage, ESR or source impedance. Dots do not depict free charges crossing the dielectric.','Check source and load impedance. Locate 63.2% of the final change and compare τ with tolerances and probe capacitance.'],
['At cutoff with 5 V peak input, what is the peak output?|3.54 V|2.50 V|Amplitude is 1/√2. Half power assumes equal impedances. Check the 45° lag in time view.','5 V peak sine through R. Output across unloaded C. Positive current goes right at top.','Select a frequency ratio. R and C changes preserve this ratio. The gain cursor tracks frequency only.','Faster changes leave more voltage across R.','H = 1/(1+jωRC), fc = 1/(2πRC), ω = 2πf. Gain = 20 log₁₀|H| dB, phase = −atan(ωRC). i = C dVc/dt.','W&L RC filters Fig. 1. Steady-state voltage divider. Invalid near capacitor self-resonance.','Compare gain and phase at fc and 10 fc. Check probe loading and DC gain.'],
['10 mA DM plus 5 mA CM per line. Peak sum?|Zero|10 mA|+15 and −5 mA sum to 10 mA. A single wire mixes both modes.','S and Z are source and load ports. Both wires reference right, external return references left. Arrows are references. Dots show instantaneous direction.','Pause at T/4 and sum blue and green. Grey links denote ports only.','Opposite currents cancel. Equal currents return via chassis, planes or stray capacitance.','i₁,₂ = (Iᴄ ± Iᴅ)sin ωt. Σ = 2Iᴄ sin ωt. In-phase drives, CM per wire.','ADI Understanding Common-Mode Signals. Prescribed currents with a lumped external return. No radiation prediction.','Record enclosed wires and probe bandwidth. Including the external return can cancel the sum. Use phasors for phase differences.'],
['5 to 50 nH at 0.1 A and 1 MHz. Peak voltage?|10 times|Same|3.142 to 31.42 mV. Maximum slope occurs at zero current.','Current source drives Z. Return runs right to left. Grey high-impedance sense measures right minus left.','Compare short and detour at constant drive. L values are illustrative.','Shared inductance converts current changes to reference shifts.','i = Ipk sin ωt. ΔV = L di/dt = ωLIpk cos ωt. H·A/s = V.','ADI MT-031. Lumped L only. No resistance, mutual inductance or wave effects.','Check local references, path continuity, probe loop area and bandwidth before attributing pickup to shared impedance.'],
['2 to 20 pF at 5 V peak and 1 MHz. Current?|Same|10 times|62.83 to 628.3 µA. Insulation can couple AC.','Cₚ couples a driven conductor to an ideal reference return. Positive current goes right at top.','Compare zero and T/4. Try zero capacitance.','Changing fields redistribute charge without direct contact.','i = Cₚ dv/dt = 2πf Cₚ Vpk cos ωt. F·V/s = A. Current leads by 90°.','ADI isolated data transmission article. One path only, no resonance or return impedance.','Check actual capacitor voltage, edge spectrum and parallel paths. No compliance prediction.']]

