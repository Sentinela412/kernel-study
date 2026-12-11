import { Question } from '../types';

export const OS_UD1_PRACTICE_TEST_1_QUESTIONS: Question[] = [
  {
    id: 'iso-ud1-practice-test1-1',
    text: '¿Qué gestor de arranque es utilizado en sistemas Linux y es conocido por su flexibilidad?',
    options: ['BOOTMGR', 'LILO', 'GRUB', 'NTLDR'],
    correctIndex: 2,
  },
  {
    id: 'iso-ud1-practice-test1-2',
    text: '¿Qué acción corresponde a una buena práctica al desinstalar una aplicación crítica?',
    options: [
      'Eliminar primero los controladores de red',
      'Desactivar todas las actualizaciones del sistema',
      'Borrar manualmente cualquier carpeta del sistema',
      'Comprobar dependencias, datos asociados y posible impacto en seguridad o rendimiento',
    ],
    correctIndex: 3,
  },
  {
    id: 'iso-ud1-practice-test1-3',
    text: '¿Cuál es una característica del sistema de archivos NTFS?',
    options: [
      'Tamaño máximo de archivo de 4 GB',
      'Seguridad avanzada',
      'No soporta cifrado',
      'Alta compatibilidad con todos los sistemas',
    ],
    correctIndex: 1,
  },
  {
    id: 'iso-ud1-practice-test1-4',
    text: '¿Qué tipo de actualización de software se centra en corregir vulnerabilidades explotables?',
    options: [
      'Parche funcional',
      'Parche opcional',
      'Parche de compatibilidad',
      'Parche de seguridad',
    ],
    correctIndex: 3,
  },
  {
    id: 'iso-ud1-practice-test1-5',
    text: '¿Cuál es una ventaja clave de una arquitectura de sistema operativo jerárquica o por capas?',
    options: [
      'Interdependencia de componentes',
      'Complejidad de mantenimiento',
      'Baja escalabilidad',
      'Alta modularidad',
    ],
    correctIndex: 3,
  },
  {
    id: 'iso-ud1-practice-test1-6',
    text: '¿Qué función del anillo 0 permite al sistema operativo gestionar excepciones, fallos o condiciones anómalas sin comprometer la estabilidad del sistema?',
    options: [
      'Gestión de la memoria',
      'Manejo de condiciones de error',
      'Control de interrupciones',
      'Gestión del procesador',
    ],
    correctIndex: 1,
  },
  {
    id: 'iso-ud1-practice-test1-7',
    text: '¿Qué tipo de interfaz de usuario ofrece mayor eficiencia en el uso de recursos y es más adecuada para la administración de servidores?',
    options: [
      'Interfaz gráfica',
      'Modo texto',
      'Interfaz por voz (VUI)',
      'Cliente-servidor',
    ],
    correctIndex: 1,
  },
  {
    id: 'iso-ud1-practice-test1-8',
    text: '¿Qué innovación permitió que los usuarios interactuaran directamente con el sistema, facilitando la evolución hacia los sistemas de tiempo compartido?',
    options: [
      'Spooling',
      'Unidad de Manejo de Memoria (MMU)',
      'Terminales interactivas',
      'Multiprogramación',
    ],
    correctIndex: 2,
  },
  {
    id: 'iso-ud1-practice-test1-9',
    text: '¿Qué técnica de virtualización requiere modificaciones en el sistema operativo huésped?',
    options: [
      'Virtualización asistida por hardware',
      'Contenedores',
      'Emulación',
      'Paravirtualización',
    ],
    correctIndex: 3,
  },
  {
    id: 'iso-ud1-practice-test1-10',
    text: '¿Qué diferencia práctica existe entre un sistema autoarrancable y uno instalable?',
    options: [
      'El instalable no necesita gestor de arranque',
      'El autoarrancable puede ejecutarse desde un soporte sin instalación completa en disco',
      'El autoarrancable solo funciona con licencias OEM',
      'El instalable no puede guardar archivos',
    ],
    correctIndex: 1,
  },
];

export const OS_UD1_PRACTICE_TEST_2_QUESTIONS: Question[] = [
  {
    id: 'iso-ud1-practice-test2-1',
    text: '¿Qué técnica de virtualización permite la ejecución de sistemas operativos no diseñados para la arquitectura del anfitrión?',
    options: ['Emulación', 'Contenedores', 'Virtualización asistida por hardware', 'Paravirtualización'],
    correctIndex: 0,
  },
  {
    id: 'iso-ud1-practice-test2-2',
    text: '¿Qué herramienta de automatización de actualizaciones es específica para entornos corporativos de Windows?',
    options: [
      'WSUS (Windows Server Update Services)',
      'Snappy Driver Installer',
      'Windows Update',
      'Driver Booster',
    ],
    correctIndex: 0,
  },
  {
    id: 'iso-ud1-practice-test2-3',
    text: '¿Qué función del sistema operativo interviene cuando decide qué proceso pasa a ejecutarse en la CPU?',
    options: [
      'La planificación de procesos',
      'La gestión de licencias de usuario',
      'La instalación de controladores gráficos',
      'La compresión de archivos personales',
    ],
    correctIndex: 0,
  },
  {
    id: 'iso-ud1-practice-test2-4',
    text: '¿Qué tipo de licencia permite modificar y redistribuir el software, pero exige que las obras derivadas mantengan las mismas libertades?',
    options: [
      'Licencia Copyleft',
      'Licencia Propietaria',
      'Licencia de Dominio Público',
      'Licencia OEM',
    ],
    correctIndex: 0,
  },
  {
    id: 'iso-ud1-practice-test2-5',
    text: '¿Qué opción describe mejor una licencia copyleft?',
    options: [
      'Solo permite ejecutar el software en un equipo concreto',
      'Prohíbe acceder al código fuente',
      'Permite modificar y redistribuir, manteniendo las mismas libertades en obras derivadas',
      'Elimina cualquier obligación de citar al autor',
    ],
    correctIndex: 2,
  },
  {
    id: 'iso-ud1-practice-test2-6',
    text: '¿Qué tipo de software permite la creación y modificación de otros programas?',
    options: [
      'Software de aplicación',
      'Software de programación',
      'Software propietario',
      'Software de sistema',
    ],
    correctIndex: 1,
  },
  {
    id: 'iso-ud1-practice-test2-7',
    text: '¿Qué característica destaca en los sistemas operativos distribuidos frente a los centralizados?',
    options: [
      'Procesamiento en un servidor central',
      'Transparencia para el usuario',
      'Limitada escalabilidad',
      'Uso de terminales tontos',
    ],
    correctIndex: 1,
  },
  {
    id: 'iso-ud1-practice-test2-8',
    text: 'En una instalación de Ubuntu, ¿qué punto de montaje debe existir para alojar el sistema de archivos principal?',
    options: ['/swap', '/home únicamente', 'C:\\Windows', '/'],
    correctIndex: 3,
  },
  {
    id: 'iso-ud1-practice-test2-9',
    text: '¿Qué tipo de software puede usarse, copiarse, modificarse y redistribuirse con restricciones mínimas al estar disponible para uso público?',
    options: [
      'Software de dominio público',
      'Software OEM',
      'Software comercial cerrado',
      'Software propietario',
    ],
    correctIndex: 0,
  },
  {
    id: 'iso-ud1-practice-test2-10',
    text: '¿Qué tipo de hipervisor ofrece mayor rendimiento y control de recursos?',
    options: [
      'Hipervisor tipo 2',
      'Paravirtualización',
      'Hipervisor tipo 1',
      'Emulación',
    ],
    correctIndex: 2,
  },
];

export const OS_UD1_PRACTICE_TEST_3_QUESTIONS: Question[] = [
  {
    id: 'iso-ud1-practice-test3-1',
    text: '¿Qué herramienta de Windows permite ejecutar acciones automáticas en función de una programación o de determinados eventos del sistema?',
    options: [
      'Visor de Eventos de Windows',
      'Monitor de rendimiento',
      'Administrador de dispositivos',
      'Programador de tareas',
    ],
    correctIndex: 3,
  },
  {
    id: 'iso-ud1-practice-test3-2',
    text: '¿Qué característica es común en los sistemas operativos multiusuario?',
    options: [
      'Limitación a un solo usuario simultáneo',
      'Menor enfoque en seguridad',
      'Uso personal y dispositivo único',
      'Administración compleja de recursos',
    ],
    correctIndex: 3,
  },
  {
    id: 'iso-ud1-practice-test3-3',
    text: 'En un entorno empresarial, ¿qué método ofrece mayor eficiencia y escalabilidad para distribuir aplicaciones a múltiples equipos?',
    options: [
      'Instalación desde CD/DVD',
      'Instalación mediante pendrive',
      'Instalación manual equipo por equipo',
      'Instalación por red o despliegue centralizado',
    ],
    correctIndex: 3,
  },
  {
    id: 'iso-ud1-practice-test3-4',
    text: '¿Qué modelo de cómputo distribuido se utiliza habitualmente en cálculo científico, renderizado o procesamiento intensivo mediante equipos homogéneos conectados por una red local de alta velocidad?',
    options: [
      'Cliente-servidor',
      'Clústeres',
      'Grids',
      'Máquinas virtuales',
    ],
    correctIndex: 1,
  },
  {
    id: 'iso-ud1-practice-test3-5',
    text: '¿Qué tipo de partición permite contener múltiples particiones lógicas en un disco MBR?',
    options: [
      'Partición extendida',
      'Partición primaria',
      'Partición de arranque',
      'Partición de sistema',
    ],
    correctIndex: 0,
  },
  {
    id: 'iso-ud1-practice-test3-6',
    text: '¿Qué aspecto debe revisarse antes de instalar dos sistemas operativos en el mismo equipo para evitar problemas de arranque?',
    options: [
      'El número de aplicaciones de ofimática instaladas',
      'La marca del monitor utilizado',
      'La configuración del fondo de escritorio',
      'El orden de instalación y la compatibilidad del gestor de arranque',
    ],
    correctIndex: 3,
  },
  {
    id: 'iso-ud1-practice-test3-7',
    text: '¿Qué arquitectura de sistema operativo presenta mayor riesgo de colapso total si falla un componente crítico del núcleo?',
    options: [
      'Capas/Anillos',
      'Monolítica',
      'Jerárquica',
      'Cliente-Servidor',
    ],
    correctIndex: 1,
  },
  {
    id: 'iso-ud1-practice-test3-8',
    text: '¿Qué gestor de arranque suele emplearse en distribuciones Linux actuales para gestionar varios sistemas operativos?',
    options: [
      'NTLDR en sistemas UEFI modernos',
      'BOOTMGR en todos los casos',
      'GRUB',
      'FAT32',
    ],
    correctIndex: 2,
  },
  {
    id: 'iso-ud1-practice-test3-9',
    text: '¿Qué riesgo se reduce al comprobar los requisitos de hardware antes de instalar un sistema operativo?',
    options: [
      'El consumo eléctrico del monitor',
      'La necesidad de usar una contraseña',
      'La existencia de archivos temporales del navegador',
      'Incompatibilidades que impidan una instalación o funcionamiento correcto',
    ],
    correctIndex: 3,
  },
  {
    id: 'iso-ud1-practice-test3-10',
    text: '¿Qué es una ventaja de usar contenedores en lugar de máquinas virtuales?',
    options: [
      'Mayor eficiencia en el uso de recursos',
      'Mayor tiempo de inicio',
      'Soporte para múltiples sistemas operativos',
      'Aislamiento completo del sistema',
    ],
    correctIndex: 0,
  },
];
