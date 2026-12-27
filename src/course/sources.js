
const sources={
 dmm:['Keysight · How to use a digital multimeter','2022 · DC voltage, current, resistance','https://www.keysight.com/blogs/en/tech/bench/2022/06/14/how-to-use-a-digital-multimeter'],
 res:['OpenStax · University Physics Vol. 2','§§9.1–9.5 · Current, resistance, Ohm’s law and power','https://openstax.org/books/university-physics-volume-2/pages/9-summary'],
 dc:['OpenStax · University Physics Vol. 2','§§10.1–10.3, 10.5 · DC circuits, Kirchhoff and RC','https://openstax.org/books/university-physics-volume-2/pages/10-summary'],
 meter:['OpenStax · University Physics Vol. 2','§10.4 · Electrical Measuring Instruments','https://openstax.org/books/university-physics-volume-2/pages/10-4-electrical-measuring-instruments'],
 capacitor:['OpenStax · University Physics Vol. 2','§8.1 · Capacitors and Capacitance','https://openstax.org/books/university-physics-volume-2/pages/8-1-capacitors-and-capacitance'],
 energy:['OpenStax · University Physics Vol. 2','§8.3 · Energy Stored in a Capacitor','https://openstax.org/books/university-physics-volume-2/pages/8-3-energy-stored-in-a-capacitor'],
 faraday:['OpenStax · University Physics Vol. 2','Ch. 13 · Faraday’s law and generator EMF','https://openstax.org/books/university-physics-volume-2/pages/13-key-equations'],
 ac:['OpenStax · University Physics Vol. 2','§§15.1–15.6 · AC, RMS, power and transformers','https://openstax.org/books/university-physics-volume-2/pages/15-summary'],
 rlc:['OpenStax · University Physics Vol. 2','§15.3 · RLC Series Circuits with AC','https://openstax.org/books/university-physics-volume-2/pages/15-3-rlc-series-circuits-with-ac'],
 led:['TI · Fundamentals to automotive LED driver circuits','SLYY163 · pp. 3–4 · current limiting','https://www.ti.com/lit/wp/slyy163/slyy163.pdf'],
 diode:['MIT OpenCourseWare · 6.622 Power Electronics','Spring 2023 · Lecture 2, Analysis Methods and Rectifiers','https://ocw.mit.edu/courses/6-622-power-electronics-spring-2023/mit6_622_s23_lec02_hand.pdf'],
 full:['Analog Devices · Full Bridge Rectifier','Glossary · bridge operation','https://www.analog.com/en/resources/glossary/full-bridge-rectifier.html'],
 smu:['SMU · Worksheet 7: Time-varying RC circuits','Summer 2025 · Measurement 1','https://www.physics.smu.edu/tneumann/110X_Summer2025/intro/1106/worksheet7/'],
 filter:['Washington and Lee University · Just Passing Through: RC filters','Fall 2022 · Fig. 1','https://erickson.academic.wlu.edu/files/courses_2022/circuits_f2022/labs/RC_filters_f2022.pdf'],
 ntc:['TI · Thermal switch circuit','SNOAA02A · Design step 4 · β model','https://www.ti.com/lit/ab/snoaa02a/snoaa02a.pdf'],
 bridge:['Analog Devices · Design Considerations for a Low-Cost Sensor and A/D Interface','Wheatstone bridge','https://www.analog.com/en/resources/technical-articles/design-considerations-for-a-low-cost-sensor-and-ad-interface.html'],
 amp:['Analog Devices · Ideal Voltage Feedback Op Amp','MT-032 · Rev. 0, Fig. 6, non-inverting amplifier','https://www.analog.com/media/en/training-seminars/tutorials/MT-032.pdf'],
 mos:['TI · Fundamentals of On-Resistance in Load Switches','SLVA771 · linear region','https://www.ti.com/lit/an/slva771/slva771.pdf'],
 adc:['Analog Devices · Data Conversion Handbook','Ch. 2 · Fig. 2.5 · ideal ADC','https://www.analog.com/media/en/training-seminars/design-handbooks/Data-Conversion-Handbook/Chapter2.pdf'],
 alias:['Analog Devices · What the Nyquist Criterion Means to Your Sampled Data System Design','MT-002 · Rev. A','https://www.analog.com/media/en/training-seminars/tutorials/MT-002.pdf'],
 logic:['TI · SN74HC08','2-input AND','https://www.ti.com/product/SN74HC08'],
 or:['TI · SN74HC32','2-input OR','https://www.ti.com/product/SN74HC32'],
 nand:['TI · SN74HC00','2-input NAND','https://www.ti.com/product/SN74HC00'],
 modes:['Analog Devices · Understanding Common-Mode Signals','Two-wire parallel and earth return','https://www.analog.com/en/resources/technical-articles/2022/07/16/08/25/understanding-commonmode-signals.html'],
 return:['Analog Devices · Grounding Data Converters and Solving the Mystery of AGND and DGND','MT-031 · Rev. A, pp. 2–3','https://www.analog.com/media/en/training-seminars/tutorials/MT-031.pdf'],
 stray:['Analog Devices · Isolated Data Transmission and Power Conversion Integrated Into a Surface-Mount Package','Barrier capacitance','https://www.analog.com/en/resources/technical-articles/isolated-data-transmission-and-power-conversion-integrated-into-a-surface-mount-package.html']
}
labs.meters.source.push('dmm')
labs.divider.source.push('dmm')
labs.logic.source.push('or','nand')
labs.sensor.source.push('adc')

