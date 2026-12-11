import { Question } from '../types';

export const OS_UD2_PRACTICE_TEST_1_QUESTIONS: Question[] = [
  {
    id: 'iso-ud2-practice-test1-1',
    text: '¿Qué estrategia de seguridad, mencionada en el texto, contrarresta eficazmente los ataques que intentan adivinar contraseñas probando palabras comunes?',
    options: [
      'Aplicar requisitos de complejidad de contraseña',
      'Compartir contraseñas entre usuarios',
      'Usar palabras comunes como contraseña',
      'Permitir intentos ilimitados de acceso',
    ],
    correctIndex: 0,
  },
  {
    id: 'iso-ud2-practice-test1-2',
    text: '¿Qué tipo de perfil de usuario en Windows guarda los cambios de configuración de forma centralizada para que estén disponibles en distintos equipos del dominio?',
    options: ['Perfil móvil', 'Perfil temporal', 'Perfil local', 'Perfil obligatorio'],
    correctIndex: 0,
  },
  {
    id: 'iso-ud2-practice-test1-3',
    text: '¿Qué ventaja tiene cambiar la ruta de la carpeta particular de un usuario a un recurso de red?',
    options: [
      'Convertir el usuario en administrador',
      'Centralizar sus datos y facilitar copias de seguridad o movilidad',
      'Impedir el uso de perfiles locales',
      'Eliminar la necesidad de autenticación',
    ],
    correctIndex: 1,
  },
  {
    id: 'iso-ud2-practice-test1-4',
    text: 'Si un empleado deja temporalmente la empresa pero debe conservarse su información, ¿qué acción es más adecuada?',
    options: [
      'Compartir la contraseña con otro usuario',
      'Eliminar definitivamente la cuenta',
      'Deshabilitar la cuenta de usuario',
      'Cambiar el nombre del equipo',
    ],
    correctIndex: 2,
  },
  {
    id: 'iso-ud2-practice-test1-5',
    text: '¿Cuál es la función principal de los demonios en un sistema operativo?',
    options: [
      'Proporcionar acceso a la red',
      'Gestionar la interfaz gráfica',
      'Ejecutar procesos en segundo plano',
      'Controlar el hardware directamente',
    ],
    correctIndex: 2,
  },
  {
    id: 'iso-ud2-practice-test1-6',
    text: '¿Qué medida reduce el éxito de ataques de fuerza bruta sobre cuentas locales?',
    options: [
      'Usar contraseñas sin caducidad',
      'Permitir intentos ilimitados',
      'Asignar todos los usuarios al grupo Administradores',
      'Bloquear la cuenta tras varios intentos fallidos',
    ],
    correctIndex: 3,
  },
  {
    id: 'iso-ud2-practice-test1-7',
    text: '¿Qué tipo de usuario en Linux tiene acceso total al sistema y se identifica por el UID 0?',
    options: ['Usuario normal', 'Usuario del sistema', 'Usuario invitado', 'Usuario root'],
    correctIndex: 3,
  },
  {
    id: 'iso-ud2-practice-test1-8',
    text: 'En un entorno Linux, ¿qué comando permite modificar atributos de un usuario existente, como su grupo primario o directorio home, sin crear uno nuevo?',
    options: ['adduser', 'chmod', 'groupadd', 'usermod'],
    correctIndex: 3,
  },
  {
    id: 'iso-ud2-practice-test1-9',
    text: 'En el contexto de la seguridad de contraseñas, ¿qué técnica añade datos aleatorios durante el proceso de hashing para dificultar los ataques que buscan contraseñas con hashes idénticos?',
    options: ['Cifrado simétrico', 'Cifrado asimétrico', 'Salting', 'Bloqueo de cuentas'],
    correctIndex: 2,
  },
  {
    id: 'iso-ud2-practice-test1-10',
    text: '¿Qué tipo de perfil de Windows impide que los cambios del usuario se guarden al cerrar sesión?',
    options: [
      'Perfil temporal de recuperación',
      'Perfil obligatorio',
      'Perfil local con AppData',
      'Perfil móvil',
    ],
    correctIndex: 1,
  },
];

export const OS_UD2_PRACTICE_TEST_2_QUESTIONS: Question[] = [
  {
    id: 'iso-ud2-practice-test2-1',
    text: 'Si un administrador necesita permitir que un usuario realice copias de seguridad del sistema aunque no tenga permisos sobre todos los archivos, ¿qué debe asignarle?',
    options: [
      'Un permiso NTFS de lectura',
      'Una carpeta compartida',
      'Un derecho de usuario o privilegio',
      'Un perfil móvil',
    ],
    correctIndex: 2,
  },
  {
    id: 'iso-ud2-practice-test2-2',
    text: '¿Qué archivo en Windows almacena las contraseñas de los usuarios de forma cifrada?',
    options: ['boot.ini', 'Security Account Manager (SAM)', 'NTUSER.DAT', 'system.ini'],
    correctIndex: 1,
  },
  {
    id: 'iso-ud2-practice-test2-3',
    text: '¿Qué algoritmo de cifrado simétrico es ampliamente utilizado por su seguridad y eficiencia en el cifrado de datos?',
    options: ['SHA-512', 'ECC', 'RSA', 'AES'],
    correctIndex: 3,
  },
  {
    id: 'iso-ud2-practice-test2-4',
    text: '¿Qué algoritmo de cifrado, mencionado en el texto, se destaca por su alta seguridad con claves de menor tamaño, haciéndolo ideal para dispositivos con recursos limitados?',
    options: ['RSA', 'ECC', 'SHA-512', 'AES'],
    correctIndex: 1,
  },
  {
    id: 'iso-ud2-practice-test2-5',
    text: '¿Qué comando en Unix/Linux se utiliza para desbloquear una cuenta de usuario?',
    options: ['chage -U', 'usermod -L', 'usermod -U', 'chage -E'],
    correctIndex: 2,
  },
  {
    id: 'iso-ud2-practice-test2-6',
    text: '¿Qué archivo en Linux contiene la información de los grupos del sistema?',
    options: ['/etc/shadow', '/etc/hosts', '/etc/group', '/etc/passwd'],
    correctIndex: 2,
  },
  {
    id: 'iso-ud2-practice-test2-7',
    text: '¿Cuál es el propósito de la carpeta AppData en Windows?',
    options: [
      'Almacenar configuraciones y datos de aplicaciones',
      'Guardar documentos personales del usuario',
      'Almacenar archivos temporales de internet',
      'Contener archivos del sistema operativo',
    ],
    correctIndex: 0,
  },
  {
    id: 'iso-ud2-practice-test2-8',
    text: '¿Qué protocolo de autenticación utiliza un sistema de claves simétricas y un servidor de confianza centralizado?',
    options: ['RADIUS', 'OAuth', 'LDAP', 'Kerberos'],
    correctIndex: 3,
  },
  {
    id: 'iso-ud2-practice-test2-9',
    text: '¿Qué grupo en Windows tiene permisos para realizar copias de seguridad y restaurar archivos?',
    options: [
      'Usuarios avanzados',
      'Operadores de copia de seguridad',
      'Administradores',
      'Invitados',
    ],
    correctIndex: 1,
  },
  {
    id: 'iso-ud2-practice-test2-10',
    text: 'En el contexto de la administración de usuarios en Windows, ¿qué herramienta permite la gestión de cuentas en un entorno de Directorio Activo, ofreciendo control centralizado sobre múltiples sistemas?',
    options: [
      'Usuarios y equipos de Active Directory',
      'Administrador de tareas',
      'lusrmgr.msc',
      'Panel de control',
    ],
    correctIndex: 0,
  },
];

export const OS_UD2_PRACTICE_TEST_3_QUESTIONS: Question[] = [
  {
    id: 'iso-ud2-practice-test3-1',
    text: '¿Qué componente, fundamental en la administración de software de base, se ejecuta en segundo plano y facilita funciones críticas del sistema como la gestión de red y la seguridad?',
    options: [
      'Periféricos',
      'Controladores',
      'Servicios y demonios',
      'Scripts de inicio',
    ],
    correctIndex: 2,
  },
  {
    id: 'iso-ud2-practice-test3-2',
    text: '¿Qué comando en Linux se utiliza para cambiar el grupo primario de un usuario?',
    options: ['groupmod -g', 'usermod -g', 'chgrp -g', 'useradd -g'],
    correctIndex: 1,
  },
  {
    id: 'iso-ud2-practice-test3-3',
    text: '¿Qué tipo de cifrado es más lento debido a su complejidad matemática, pero no requiere compartir la clave privada?',
    options: [
      'Cifrado simétrico',
      'Cifrado de clave compartida',
      'Cifrado de clave única',
      'Cifrado asimétrico',
    ],
    correctIndex: 3,
  },
  {
    id: 'iso-ud2-practice-test3-4',
    text: '¿Qué archivo en sistemas Linux contiene información sobre los usuarios del sistema, incluyendo su directorio principal y shell asignado, pero NO sus contraseñas encriptadas?',
    options: ['/etc/passwd', '/etc/shadow', '/etc/group', '/home'],
    correctIndex: 0,
  },
  {
    id: 'iso-ud2-practice-test3-5',
    text: '¿Qué tipo de cuenta en Windows tiene privilegios limitados y suele estar deshabilitada por defecto?',
    options: [
      'Cuenta de usuario Estándar',
      'Cuenta de usuario Root',
      'Cuenta de usuario Invitado',
      'Cuenta de usuario Administrador',
    ],
    correctIndex: 2,
  },
  {
    id: 'iso-ud2-practice-test3-6',
    text: '¿Qué consola permite administrar usuarios y grupos locales en Windows fuera de un dominio?',
    options: [
      'Visor de eventos',
      'Usuarios y equipos de Active Directory exclusivamente',
      'Monitor de rendimiento',
      'lusrmgr.msc',
    ],
    correctIndex: 3,
  },
  {
    id: 'iso-ud2-practice-test3-7',
    text: '¿Qué comando en Linux se utiliza para crear un nuevo grupo?',
    options: ['mkgroup', 'newgroup', 'addgrupo', 'groupadd'],
    correctIndex: 3,
  },
  {
    id: 'iso-ud2-practice-test3-8',
    text: 'Al crear usuarios locales para varios perfiles laborales, ¿qué práctica simplifica la asignación de permisos?',
    options: [
      'Guardar las contraseñas en archivos de texto',
      'Usar una única cuenta compartida',
      'Crear siempre cuentas de administrador',
      'Agrupar usuarios en grupos con permisos comunes',
    ],
    correctIndex: 3,
  },
  {
    id: 'iso-ud2-practice-test3-9',
    text: '¿Qué diferencia principal hay entre cifrado simétrico y asimétrico?',
    options: [
      'El simétrico usa la misma clave para cifrar y descifrar; el asimétrico usa un par de claves',
      'El simétrico solo sirve para contraseñas de Linux',
      'El asimétrico no permite firmar datos',
      'El simétrico siempre es público y el asimétrico no usa claves',
    ],
    correctIndex: 0,
  },
  {
    id: 'iso-ud2-practice-test3-10',
    text: '¿Qué consola de Windows permite gestionar usuarios y grupos locales en un equipo que no forma parte de un dominio?',
    options: [
      'Administrador de tareas',
      'lusrmgr.msc',
      'Editor del Registro',
      'Usuarios y equipos de Active Directory',
    ],
    correctIndex: 1,
  },
];

export const OS_UD2_PRACTICE_TEST_4_QUESTIONS: Question[] = [
  {
    id: 'iso-ud2-practice-test4-1',
    text: 'En Linux, ¿qué comando permite añadir un usuario existente a un grupo secundario sin eliminar pertenencias previas?',
    options: ['groupadd -d', 'chown -U', 'usermod -aG', 'chmod -R'],
    correctIndex: 2,
  },
  {
    id: 'iso-ud2-practice-test4-2',
    text: '¿Qué acción, relacionada con la gestión de cuentas de usuario, preserva la información del usuario mientras se previene su acceso, siendo reversible y útil en situaciones temporales?',
    options: [
      'Bloquear la cuenta',
      'Cambiar la contraseña',
      'Deshabilitar la cuenta',
      'Eliminar la cuenta',
    ],
    correctIndex: 2,
  },
  {
    id: 'iso-ud2-practice-test4-3',
    text: '¿Qué archivo de Linux debe protegerse especialmente porque contiene hashes de contraseñas?',
    options: ['/etc/hosts', '/etc/shadow', '/home', '/etc/group'],
    correctIndex: 1,
  },
  {
    id: 'iso-ud2-practice-test4-4',
    text: '¿Qué tipo de cifrado utiliza la misma clave para cifrar y descifrar datos?',
    options: [
      'Cifrado de clave pública',
      'Cifrado simétrico',
      'Cifrado asimétrico',
      'Cifrado de clave privada',
    ],
    correctIndex: 1,
  },
  {
    id: 'iso-ud2-practice-test4-5',
    text: '¿Qué archivo en Linux contiene los hashes de las contraseñas de los usuarios?',
    options: ['/etc/hosts', '/etc/shadow', '/etc/group', '/etc/passwd'],
    correctIndex: 1,
  },
  {
    id: 'iso-ud2-practice-test4-6',
    text: '¿Qué comando en Linux se utiliza para añadir un usuario a un grupo secundario?',
    options: ['groupadd -aG', 'adduser -G', 'usermod -aG', 'chown -G'],
    correctIndex: 2,
  },
  {
    id: 'iso-ud2-practice-test4-7',
    text: '¿Qué herramienta permite aplicar configuraciones y restricciones centralizadas a usuarios y equipos dentro de un dominio Windows?',
    options: [
      'Monitor de rendimiento',
      'Directiva de grupo',
      'Editor de texto',
      'Administrador de dispositivos',
    ],
    correctIndex: 1,
  },
  {
    id: 'iso-ud2-practice-test4-8',
    text: '¿Qué función tienen los servicios o demonios del sistema operativo?',
    options: [
      'Instalar físicamente periféricos',
      'Ejecutar procesos en segundo plano que proporcionan funciones del sistema',
      'Mostrar únicamente el escritorio gráfico',
      'Eliminar usuarios inactivos automáticamente',
    ],
    correctIndex: 1,
  },
  {
    id: 'iso-ud2-practice-test4-9',
    text: '¿Qué característica de los perfiles móviles en Windows permite una experiencia homogénea en diferentes dispositivos?',
    options: [
      'Configuración local',
      'Sincronización manual',
      'Uso exclusivo en un dispositivo',
      'Almacenamiento en servidor',
    ],
    correctIndex: 3,
  },
  {
    id: 'iso-ud2-practice-test4-10',
    text: '¿Qué política de bloqueo de cuentas ayuda a prevenir ataques de fuerza bruta?',
    options: [
      'No cambiar contraseñas regularmente',
      'Permitir contraseñas simples',
      'Bloquear la cuenta después de intentos fallidos',
      'Usar contraseñas cortas',
    ],
    correctIndex: 2,
  },
];
