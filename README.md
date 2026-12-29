# Circuit Atlas · 电子电路实验室 v0.2

> [!IMPORTANT]
> **[MIT + Commons Clause 1.0](LICENSE)**
>
> 个人和企业均可免费使用、修改和分享。**禁止直接转售或换名出售**，也不得对价值全部或主要来自本软件功能的产品或服务收费。可以集成到有独立价值的商业产品中，前提是其价值并非全部或主要来自本软件。分发副本或实质性部分时，请保留版权声明和完整许可（含 Commons Clause）。
>
> Free to use, modify and share, including for internal business use. **No direct resale or rebranding for sale.** You may integrate this software into commercial products, but you may not charge for products or services whose value derives entirely or substantially from its functionality. Include the copyright and full license notices, including the Commons Clause, in copies or substantial portions.

**[在线打开电路实验室](https://eliolai.github.io/circuit-atlas/)** · [六页分级任务单](https://eliolai.github.io/circuit-atlas/%E5%88%86%E7%BA%A7%E4%BB%BB%E5%8A%A1%E5%8D%95.html)

[下载 ZIP](https://github.com/ElioLai/circuit-atlas/archive/refs/heads/main.zip) · [MIT + Commons Clause 1.0](LICENSE) · [实验预览](checks/course/1366-first.png)

从 GitHub 下载仓库 ZIP 后先解压，进入「审阅」文件夹。

**双击 [审阅/index.html](审阅/index.html)** 就能开始。主程序是离线单文件，内含中英文。没有设备接口，无需登录。可配合 [六页分级任务单](审阅/分级任务单.html)，两份 HTML 放在同一个文件夹里，任务单上的课名就能跳转。中文任务单支持打印，纸面隐藏答案。

30 个主线实验，35 项元件与电路图解。其中 6 项带小实验。课程地图允许自由跳转。年龄和阶段是建议顺序，未宣称覆盖整套课标或完整大学课程。

![点亮小灯泡实验](checks/course/1366-first.png)

## 怎么开始

| 面向谁 | 先试什么 | 学会后能做什么 |
| --- | --- | --- |
| 亲子启蒙 · 01–04 | [点亮小灯泡](https://eliolai.github.io/circuit-atlas/#loop) → 什么能接通电路 → 两盏灯排成一队 → 两盏灯各走一条路 | 指出完整回路。点「自己接线」，用两个端点接一根线，做单灯、串联、并联。 |
| 初中 · 05–10 | [每秒的电荷](https://eliolai.github.io/circuit-atlas/#charge) → 电表 → [欧姆定律](https://eliolai.github.io/circuit-atlas/#ohm) → 分压分流 → 电功率 → LED | 分清 A、V、Ω、J 和 W。选限流电阻，交换表笔看符号。 |
| 高中 · 11–18 | 电阻率 → [电动势与内阻](https://eliolai.github.io/circuit-atlas/#cell) → 分压负载 → 电容器储能 → RC 充放电 → 发电机 → 变压器 → 热敏电阻 | 用两组读数反求内阻，比较测量误差，联系能量、感应、交流和传感。 |
| 大学入门 · 19–26 | 整流 → [低通](https://eliolai.github.io/circuit-atlas/#low) → RLC 谐振 → 电桥 → 放大器 → MOSFET → [采样](https://eliolai.github.io/circuit-atlas/#adc) → 逻辑门 | 解释带宽、饱和、混叠和控制条件，分清信号与能量的路径。 |
| 工程复核 · 27–29 | [差模与共模](https://eliolai.github.io/circuit-atlas/#modes) → 共享回流电感 → 寄生电容 | 在 T/4 核对两线电流的代数和，比较回流路径和高频耦合。 |
| 综合设计 · 30 | [模拟机箱温度指示器](https://eliolai.github.io/circuit-atlas/#project) | 从热敏分压追到 LED，检查公差、干扰、响应和故障。 |

第一课可以先问孩子「只有去的路，灯会亮吗？」。把开关合上，拔掉下面的线，再去试接线。点图中元件打开图鉴，点可操作部件直接改变状态。启蒙与初中可切换实物示意和符号，水平拖动或点「旋转」调整二维实验板角度。点击课程地图进入其他阶段。

## 操作与记录

- **先预测，再操作**。下方的预测题可载入示例。旁边的挑战必须自己改动设置才判定。「给我提示」不会替你完成。课程首页的计数只记录主线挑战。
- **看不懂时**，打开「组件解说」。L1 认元件，L2 做操作，L3 分为通俗理解、物理机制、技术依据，L4 给出复核方法。图鉴可搜索中英文名称。熔断器、继电器、光耦、BJT、LDO、比较器提供独立的可调小实验。
- **记录本**。点「记一笔」留下参数和读数。可以复现、导出 UTF-8 CSV 或打印。记录只在本次页面内保留，刷新前请导出。若浏览器允许本地存储，语言与挑战进度会保存在当前浏览器。移动文件、更换浏览器、清除站点数据后进度可能变化。
- **测量**。在「电流表和电压表」或「分压器接上负载后」点「自己测量」。电压挡可移动表笔，电流挡提供串联测点，电阻挡自动分离样品。2 V 挡的最大正读数为 1.999 V。选择有内阻的电压表，观察它对电路的影响。
- **看图**。白点表示约定电流方向，金属中的电子漂移方向相反。白点速度、灯光亮度和示意尺寸用于观察趋势。静态电路只显示稳态。在 1× 下，时域窗口约十秒播完，真实时间看 t。左右同色刻度对应不同量纲，同量纲共用一轴。T 是周期，τ 是时间常数，pk 是峰值。RC 时域与低通间直接跳转可沿用同组 R、C，低通滑杆控制频率比。
- **设计复核**。第 30 课点「电路与滤波波形」。改变电容，比较 35 °C 的 50 Hz 纹波与 25→50 °C 的响应。主图读标称直流值，复核卡取元件偏差边界。满足三项条件后复核四种工况，改动设计参数需要重新检查工况。所有阈值均为练习值。

## 使用边界

全程只在屏幕上练习。不要接入电源、仪器、医疗设备或人体。机箱温度是合成数据，未涉及患者或临床阈值。没有真实安规检测、EMC 限值判定或器件选型承诺。各电路有固定教学拓扑，自己接线的范围为理想电池、开关和最多两盏相同的小灯。模型忽略的条件、参考章节和第三方许可见 [技术依据](依据与边界.md)。

## 可选的本机 PWA

双击版不需要运行服务。如需试用独立缓存，在项目根目录的 PowerShell 7 执行下列命令，浏览器打开 [本机入口](http://127.0.0.1:18404/)。服务只监听回环地址，仅提供五个静态文件。看到页脚「可离线使用」后可用 Ctrl+C 停止服务，再在同一浏览器用同一地址重新打开。更新版本时重新运行服务，加载并刷新。是否提供安装按钮由浏览器决定。

~~~powershell
python -B local.py
~~~

## 源码与复核

- src/model.js 继承原五个实验的解析式。src/course 包含课程目录、模型、SVG 绘图、交互、学习内容、元件和辅助实验。src/handout.cjs 用同一个目录生成任务单。
- src/pwa 为可选缓存入口，pwa 为构建结果。审阅包含不依赖服务器的交付件。versions 保留 0.1 原型。checks/course 下有数值测试与独立浏览器脚本。
- 构建使用 PowerShell 7 与 Node.js，无需 npm 安装。浏览器核验另需 Python、Playwright、Pillow 和 Edge。所有脚本从本项目根目录运行。无需修改系统代理或安装扩展。

~~~powershell
pwsh -NoProfile -File ./build.ps1
node checks/math.cjs
node checks/course/model.cjs
node checks/course/addons.cjs
python -B checks/course/browser.py release 1366 390
python -B checks/course/browser.py extra 1366 390
python -B checks/course/browser.py layout 320 390 768 1366
python -B checks/course/offline.py
~~~

[版本与实测记录](checks/release.md)

## 在线使用与发布

页脚显示「可离线使用」后，可以在同一浏览器里断网重开实验室。分级任务单请另行保存。

更新课程后，请按上面的构建步骤重新生成 `pwa` 目录及分级任务单。将更新后的网页文件提交到 `main` 后，[GitHub Pages 部署流程](https://github.com/ElioLai/circuit-atlas/actions/workflows/pages.yml) 会发布本站。

## 免费使用与二次开发

本版本的原创代码、教学图示和配套文档适用[MIT + Commons Clause 1.0](LICENSE)。第三方组件沿用各自许可证。引用的标准、手册、商标及外部资料归各自权利人所有。

## Quick start

[Open the interactive lab](https://eliolai.github.io/circuit-atlas/). Explore 30 circuit experiments, 35 illustrated topics and a printable worksheet. All wiring stays on screen. [Download the ZIP](https://github.com/ElioLai/circuit-atlas/archive/refs/heads/main.zip), extract it and open `审阅/index.html` in a modern browser. No server or account is required. See the [MIT + Commons Clause 1.0 terms](LICENSE). Third-party materials retain their own terms.
