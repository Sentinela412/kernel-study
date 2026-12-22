import { Question } from '../types';

export const HARDWARE_UD1_PRACTICE_TEST_1_QUESTIONS: Question[] = [
  { id: 'hardware-ud1-practice-test1-1', text: '¿Qué tipo de bus permite la conexión de tarjetas gráficas de alto rendimiento en la placa base?', options: ['USB', 'PCI-Express (PCIe)', 'AGP', 'ISA'], correctIndex: 1 },
  { id: 'hardware-ud1-practice-test1-2', text: 'Durante la secuencia de arranque, ¿qué función cumple UEFI frente a BIOS heredada?', options: ['Convertir discos SSD en memoria ROM', 'Ofrecer un firmware más flexible, compatible con GPT y funciones de arranque seguro', 'Eliminar la necesidad de memoria RAM', 'Sustituir físicamente la placa base'], correctIndex: 1 },
  { id: 'hardware-ud1-practice-test1-3', text: '¿Qué tipo de memoria RAM es más eficiente en términos de velocidad y consumo energético?', options: ['DDR4', 'DDR2', 'RDRAM', 'SDRAM'], correctIndex: 0 },
  { id: 'hardware-ud1-practice-test1-4', text: '¿Qué componente de la BIOS permite la selección del dispositivo de arranque?', options: ['POST', 'Secure Boot', 'CMOS', 'Boot Sequence'], correctIndex: 3 },
  { id: 'hardware-ud1-practice-test1-5', text: '¿Qué tipo de memoria se utiliza en las tarjetas gráficas para almacenar texturas y datos gráficos?', options: ['SRAM', 'SDRAM', 'DDR', 'GDDR'], correctIndex: 3 },
  { id: 'hardware-ud1-practice-test1-6', text: '¿Qué tipo de memoria se utiliza en las tarjetas gráficas dedicadas para mejorar el rendimiento gráfico?', options: ['EEPROM', 'SRAM', 'VRAM', 'DRAM'], correctIndex: 2 },
  { id: 'hardware-ud1-practice-test1-7', text: '¿Qué tipo de bus se utiliza para conectar dispositivos de almacenamiento en sistemas modernos?', options: ['USB', 'PATA', 'SCSI', 'SATA'], correctIndex: 3 },
  { id: 'hardware-ud1-practice-test1-8', text: '¿Qué tipo de memoria caché es la más rápida pero de menor tamaño?', options: ['L2', 'L1', 'L3', 'DRAM'], correctIndex: 1 },
  { id: 'hardware-ud1-practice-test1-9', text: '¿Qué herramienta permite detectar y supervisar los sensores térmicos en sistemas basados en Linux?', options: ['lm-sensors', 'HWMonitor', 'CoreTemp', 'SpeedFan'], correctIndex: 0 },
  { id: 'hardware-ud1-practice-test1-10', text: '¿Qué síntoma puede indicar un problema de fuente de alimentación en un equipo?', options: ['Cambio automático del idioma del sistema operativo', 'Apagados aleatorios o inestabilidad al aumentar la carga de trabajo', 'Aumento de resolución en el monitor', 'Mejora del rendimiento gráfico sin intervención'], correctIndex: 1 },
];

export const HARDWARE_UD1_PRACTICE_TEST_2_QUESTIONS: Question[] = [
  { id: 'hardware-ud1-practice-test2-1', text: '¿Qué protocolo se utiliza en la capa de red para determinar la ruta óptima de los datos?', options: ['UDP', 'TCP', 'HTTP', 'OSPF'], correctIndex: 3 },
  { id: 'hardware-ud1-practice-test2-2', text: 'En una placa base con varios bancos de RAM, ¿qué dato debe comprobarse antes de ampliar memoria para evitar incompatibilidades?', options: ['El sistema de archivos usado en el disco principal', 'La marca del monitor conectado al equipo', 'El tipo de módulo, la velocidad admitida y la capacidad máxima soportada por placa y CPU', 'Solo el color de los disipadores de los módulos'], correctIndex: 2 },
  { id: 'hardware-ud1-practice-test2-3', text: '¿Qué tipo de memoria se utiliza en las unidades de estado sólido (SSD)?', options: ['DRAM', 'SRAM', 'Memoria flash', 'EEPROM'], correctIndex: 2 },
  { id: 'hardware-ud1-practice-test2-4', text: '¿Qué tecnología de conexión permite la transmisión de datos a través de ondas electromagnéticas?', options: ['Ethernet', 'Coaxial', 'Par trenzado', 'Wi-Fi'], correctIndex: 3 },
  { id: 'hardware-ud1-practice-test2-5', text: '¿Qué tecnología de almacenamiento ofrece las mayores velocidades de lectura y escritura?', options: ['CD-ROM', 'HDD', 'SSD', 'DVD'], correctIndex: 2 },
  { id: 'hardware-ud1-practice-test2-6', text: '¿Cuál es la función principal del POST en el arranque de un sistema?', options: ['Configurar la red', 'Cargar el sistema operativo', 'Verificar la funcionalidad del hardware', 'Actualizar el BIOS'], correctIndex: 2 },
  { id: 'hardware-ud1-practice-test2-7', text: '¿Por qué PCIe es relevante al elegir una tarjeta de expansión?', options: ['Porque define el tipo de ranura, el ancho de banda y la compatibilidad física y lógica', 'Porque sustituye a la memoria RAM', 'Porque determina el formato de los documentos ofimáticos', 'Porque impide instalar controladores de dispositivo'], correctIndex: 0 },
  { id: 'hardware-ud1-practice-test2-8', text: '¿Cuál es la principal ventaja de utilizar RAID 5 en un sistema de almacenamiento?', options: ['Menor coste', 'Mayor capacidad de almacenamiento', 'Equilibrio entre rendimiento y redundancia', 'Mayor velocidad de escritura'], correctIndex: 2 },
  { id: 'hardware-ud1-practice-test2-9', text: '¿Qué tipo de refrigeración es más eficiente para sistemas de alto rendimiento?', options: ['Refrigeración por aire', 'Ventilación pasiva', 'Refrigeración líquida', 'Disipadores de aire'], correctIndex: 2 },
  { id: 'hardware-ud1-practice-test2-10', text: '¿Qué función realiza la tecnología S.M.A.R.T. en los discos duros?', options: ['Reducir el consumo energético', 'Monitorear y reportar el estado del disco', 'Aumentar la velocidad de lectura', 'Mejorar la capacidad de almacenamiento'], correctIndex: 1 },
];

export const HARDWARE_UD1_PRACTICE_TEST_3_QUESTIONS: Question[] = [
  { id: 'hardware-ud1-practice-test3-1', text: '¿Qué tecnología permite la conexión de múltiples dispositivos en una sola cadena en entornos empresariales?', options: ['USB', 'SCSI', 'SATA', 'PATA'], correctIndex: 1 },
  { id: 'hardware-ud1-practice-test3-2', text: '¿Qué tipo de conexión es preferida para configuraciones multimonitor y resoluciones ultrapanorámicas?', options: ['VGA', 'DVI', 'HDMI', 'DisplayPort'], correctIndex: 3 },
  { id: 'hardware-ud1-practice-test3-3', text: '¿Qué ventaja aporta un SSD frente a un HDD mecánico en un equipo de usuario?', options: ['Menores tiempos de acceso y mayor velocidad de lectura y escritura', 'Mayor número de platos magnéticos', 'Menor resistencia ante golpes por partes móviles', 'Necesidad obligatoria de desfragmentación frecuente'], correctIndex: 0 },
  { id: 'hardware-ud1-practice-test3-4', text: '¿Qué papel tiene la ALU dentro de la CPU?', options: ['Gestionar físicamente los puertos USB externos', 'Realizar operaciones aritméticas y lógicas', 'Regular la velocidad de los ventiladores del chasis', 'Almacenar datos de forma permanente'], correctIndex: 1 },
  { id: 'hardware-ud1-practice-test3-5', text: '¿Qué tecnología permite la conexión de dispositivos de almacenamiento con soporte para intercambio en caliente?', options: ['IDE', 'AHCI', 'RAID', 'PATA'], correctIndex: 1 },
  { id: 'hardware-ud1-practice-test3-6', text: '¿Qué diferencia práctica existe entre una tarjeta gráfica integrada y una dedicada?', options: ['La integrada comparte recursos del sistema y la dedicada dispone de recursos gráficos propios', 'La integrada exige siempre refrigeración líquida', 'La integrada solo funciona con discos SSD y la dedicada con HDD', 'La dedicada no puede mostrar imagen en monitores externos'], correctIndex: 0 },
  { id: 'hardware-ud1-practice-test3-7', text: '¿Qué componente de la placa base permite la conexión de múltiples dispositivos periféricos?', options: ['Chipset', 'BIOS', 'Ranuras de expansión', 'CMOS'], correctIndex: 2 },
  { id: 'hardware-ud1-practice-test3-8', text: '¿Qué tipo de tarjeta gráfica utiliza parte de la memoria RAM del sistema para la visualización de datos?', options: ['Dedicada', 'Integrada', 'Externa', 'PCI'], correctIndex: 1 },
  { id: 'hardware-ud1-practice-test3-9', text: '¿Qué técnica permite aumentar la frecuencia de reloj de un componente electrónico para mejorar su rendimiento?', options: ['Overclocking', 'Undervolt', 'Throttling', 'Underclocking'], correctIndex: 0 },
  { id: 'hardware-ud1-practice-test3-10', text: '¿Qué elemento almacena temporalmente los datos e instrucciones que la CPU necesita de forma inmediata?', options: ['El chasis del equipo', 'La tarjeta de red', 'La ROM del firmware', 'La memoria RAM'], correctIndex: 3 },
];

export const HARDWARE_UD1_PRACTICE_TEST_4_QUESTIONS: Question[] = [
  { id: 'hardware-ud1-practice-test4-1', text: '¿Qué componente de la BIOS permite la actualización del firmware?', options: ['Boot Sequence', 'CMOS', 'POST', 'Flash BIOS'], correctIndex: 3 },
  { id: 'hardware-ud1-practice-test4-2', text: '¿Qué dispositivo de almacenamiento secundario de solo una escritura tiene más capacidad de almacenamiento?', options: ['BD-R', 'DVD-RW', 'EEPROM', 'HDD'], correctIndex: 0 },
  { id: 'hardware-ud1-practice-test4-3', text: '¿Qué tipo de memoria RAM es más comúnmente utilizada en computadoras portátiles?', options: ['DIMM', 'SIMM', 'RIMM', 'SO-DIMM'], correctIndex: 3 },
  { id: 'hardware-ud1-practice-test4-4', text: '¿Qué tipo de memoria se utiliza para almacenar datos esenciales de manera permanente en un sistema?', options: ['VRAM', 'SRAM', 'ROM', 'RAM'], correctIndex: 2 },
  { id: 'hardware-ud1-practice-test4-5', text: '¿Qué protocolo de la capa de transporte asegura la entrega correcta de los datos mediante confirmaciones y retransmisiones?', options: ['IP', 'TCP', 'UDP', 'HTTP'], correctIndex: 1 },
  { id: 'hardware-ud1-practice-test4-6', text: '¿Qué técnica de conexión entre tarjetas gráficas permite mejorar el rendimiento gráfico en sistemas NVIDIA?', options: ['AHCI', 'RAID', 'CrossFire', 'SLI'], correctIndex: 3 },
  { id: 'hardware-ud1-practice-test4-7', text: '¿Qué función cumple el chipset en una placa base moderna?', options: ['Coordinar la comunicación entre el procesador y otros subsistemas de la placa', 'Convertir señales HDMI en señales de red', 'Almacenar permanentemente los archivos del usuario', 'Sustituir a la fuente de alimentación'], correctIndex: 0 },
  { id: 'hardware-ud1-practice-test4-8', text: '¿Qué tipo de memoria RAM permite la transferencia de datos en los flancos de subida y bajada del reloj?', options: ['SDRAM', 'SRAM', 'RDRAM', 'DDR'], correctIndex: 3 },
  { id: 'hardware-ud1-practice-test4-9', text: '¿Qué tipo de memoria se utiliza para almacenar datos temporales que el procesador necesita de manera inmediata?', options: ['EEPROM', 'ROM', 'SRAM', 'VRAM'], correctIndex: 2 },
  { id: 'hardware-ud1-practice-test4-10', text: 'Al diagnosticar reinicios por temperatura elevada en un equipo de alto rendimiento, ¿qué componente se revisaría primero?', options: ['La configuración del gestor de arranque', 'El nombre del grupo de trabajo', 'El sistema de refrigeración y la correcta aplicación de pasta térmica', 'La licencia del sistema operativo'], correctIndex: 2 },
];

export const HARDWARE_UD1_PRACTICE_TEST_5_QUESTIONS: Question[] = [
  { id: 'hardware-ud1-practice-test5-1', text: '¿Qué tipo de memoria se utiliza para almacenar datos temporales que el procesador necesita de manera inmediata?', options: ['SRAM', 'ROM', 'VRAM', 'EEPROM'], correctIndex: 0 },
  { id: 'hardware-ud1-practice-test5-2', text: '¿Qué tipo de bus permite la conexión de tarjetas gráficas de alto rendimiento en la placa base?', options: ['USB', 'ISA', 'AGP', 'PCI-Express (PCIe)'], correctIndex: 3 },
  { id: 'hardware-ud1-practice-test5-3', text: '¿Cuál es la principal ventaja de utilizar RAID 5 en un sistema de almacenamiento?', options: ['Menor coste', 'Equilibrio entre rendimiento y redundancia', 'Mayor velocidad de escritura', 'Mayor capacidad de almacenamiento'], correctIndex: 1 },
  { id: 'hardware-ud1-practice-test5-4', text: '¿Qué tipo de memoria se utiliza para almacenar datos esenciales de manera permanente en un sistema?', options: ['VRAM', 'RAM', 'ROM', 'SRAM'], correctIndex: 2 },
  { id: 'hardware-ud1-practice-test5-5', text: '¿Qué tipo de memoria se utiliza en las tarjetas gráficas dedicadas para mejorar el rendimiento gráfico?', options: ['DRAM', 'EEPROM', 'VRAM', 'SRAM'], correctIndex: 2 },
  { id: 'hardware-ud1-practice-test5-6', text: '¿Qué protocolo de la capa de transporte asegura la entrega correcta de los datos mediante confirmaciones y retransmisiones?', options: ['HTTP', 'IP', 'TCP', 'UDP'], correctIndex: 2 },
  { id: 'hardware-ud1-practice-test5-7', text: '¿Qué tipo de memoria RAM permite la transferencia de datos en los flancos de subida y bajada del reloj?', options: ['SRAM', 'DDR', 'RDRAM', 'SDRAM'], correctIndex: 1 },
  { id: 'hardware-ud1-practice-test5-8', text: '¿Qué papel tiene la ALU dentro de la CPU?', options: ['Almacenar datos de forma permanente', 'Gestionar físicamente los puertos USB externos', 'Regular la velocidad de los ventiladores del chasis', 'Realizar operaciones aritméticas y lógicas'], correctIndex: 3 },
  { id: 'hardware-ud1-practice-test5-9', text: '¿Qué tecnología permite la conexión de múltiples dispositivos en una sola cadena en entornos empresariales?', options: ['SCSI', 'USB', 'PATA', 'SATA'], correctIndex: 0 },
  { id: 'hardware-ud1-practice-test5-10', text: '¿Qué protocolo se utiliza en la capa de red para determinar la ruta óptima de los datos?', options: ['HTTP', 'UDP', 'TCP', 'OSPF'], correctIndex: 3 },
];
