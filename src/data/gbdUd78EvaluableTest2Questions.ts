import { Question } from '../types';

export const GBD_UD78_EVALUABLE_TEST_2_QUESTIONS: Question[] = [
  {
    id: 'gbd-ud78-evaluable-test2-1',
    text: '¿Qué es un procedimiento almacenado?',
    options: [
      'Una copia de seguridad',
      'Un programa SQL guardado en el SGBD y ejecutable por nombre',
      'Una vista sin consulta',
      'Una clave compuesta',
    ],
    correctIndex: 1,
  },
  {
    id: 'gbd-ud78-evaluable-test2-2',
    text: '¿Qué hace FETCH en el manejo de un cursor?',
    options: [
      'Recupera la siguiente fila del conjunto',
      'Confirma una transacción',
      'Elimina el cursor',
      'Crea una función',
    ],
    correctIndex: 0,
  },
  {
    id: 'gbd-ud78-evaluable-test2-3',
    text: '¿Qué estructura se utiliza en SQL Server para capturar errores?',
    options: ['IF...INDEX', 'CREATE...DROP', 'TRY...CATCH', 'OPEN...CLOSE'],
    correctIndex: 2,
  },
  {
    id: 'gbd-ud78-evaluable-test2-4',
    text: '¿Qué técnica protege datos aunque alguien acceda al soporte físico de almacenamiento?',
    options: [
      'SELECT DISTINCT',
      'JOIN interno',
      'Cifrado de datos en reposo',
      'Normalización',
    ],
    correctIndex: 2,
  },
  {
    id: 'gbd-ud78-evaluable-test2-5',
    text: '¿Qué finalidad tiene probar restauraciones periódicamente?',
    options: [
      'Eliminar roles del sistema',
      'Comprobar que las copias son válidas y que el tiempo de recuperación es asumible',
      'Crear vistas automáticamente',
      'Aumentar el tamaño del log',
    ],
    correctIndex: 1,
  },
  {
    id: 'gbd-ud78-evaluable-test2-6',
    text: '¿Qué significa separar una base de datos en SQL Server mediante DETACH?',
    options: [
      'Convertirla en una copia incremental',
      'Cifrar las tablas',
      'Eliminar definitivamente los archivos',
      'Desvincular sus archivos de la instancia sin borrarlos',
    ],
    correctIndex: 3,
  },
  {
    id: 'gbd-ud78-evaluable-test2-7',
    text: '¿Qué criterio debe guiar la asignación de permisos a usuarios de base de datos?',
    options: [
      'Permisos de administrador para todos',
      'Acceso anónimo por defecto',
      'Denegar siempre cualquier lectura',
      'Principio de mínimo privilegio',
    ],
    correctIndex: 3,
  },
  {
    id: 'gbd-ud78-evaluable-test2-8',
    text: '¿Por qué deben probarse periódicamente las restauraciones?',
    options: [
      'Para eliminar permisos',
      'Para aumentar el tamaño de la base de datos',
      'Para comprobar que las copias son válidas y recuperables',
      'Para evitar usar cifrado',
    ],
    correctIndex: 2,
  },
  {
    id: 'gbd-ud78-evaluable-test2-9',
    text: '¿Qué objetivo tiene una restauración a un momento concreto?',
    options: [
      'Asignar roles',
      'Recuperar la base de datos hasta un instante anterior al fallo',
      'Cambiar el modelo conceptual',
      'Crear una tabla nueva',
    ],
    correctIndex: 1,
  },
  {
    id: 'gbd-ud78-evaluable-test2-10',
    text: '¿Qué trigger sería adecuado para registrar auditoría tras cambios en una tabla de empleados?',
    options: [
      'Un índice de texto',
      'Un trigger AFTER INSERT/UPDATE/DELETE sobre la tabla',
      'Una clave primaria compuesta',
      'Un SELECT con DISTINCT',
    ],
    correctIndex: 1,
  },
  {
    id: 'gbd-ud78-evaluable-test2-11',
    text: '¿Cuándo conviene usar un procedimiento almacenado?',
    options: [
      'Para evitar cualquier permiso',
      'Para diseñar el MER',
      'Cuando se quiere reutilizar lógica de negocio en el servidor',
      'Para sustituir todas las tablas',
    ],
    correctIndex: 2,
  },
  {
    id: 'gbd-ud78-evaluable-test2-12',
    text: '¿Qué es la autenticación en el contexto de la seguridad de bases de datos?',
    options: [
      'Proteger la integridad de los datos.',
      'Ninguna de las opciones anteriores',
      'Encriptar las comunicaciones.',
      'Verificar la identidad de los usuarios.',
    ],
    correctIndex: 3,
  },
  {
    id: 'gbd-ud78-evaluable-test2-13',
    text: '¿Qué elemento debe definirse en una política de copias de seguridad?',
    options: [
      'Frecuencia, retención, ubicación y pruebas de restauración',
      'Solo el nombre del administrador',
      'Únicamente el tamaño de las tablas',
      'Solo el número de usuarios',
    ],
    correctIndex: 0,
  },
  {
    id: 'gbd-ud78-evaluable-test2-14',
    text: '¿Qué diferencia básica hay entre una función escalar y una función de tabla?',
    options: [
      'La escalar no puede usarse en SQL',
      'Ambas eliminan cursores',
      'La de tabla siempre modifica datos',
      'La escalar devuelve un valor; la de tabla devuelve un conjunto tabular',
    ],
    correctIndex: 3,
  },
  {
    id: 'gbd-ud78-evaluable-test2-15',
    text: '¿Qué ventaja tiene capturar errores con TRY...CATCH en SQL Server?',
    options: [
      'Crea tablas automáticamente',
      'Desactiva todos los bloqueos',
      'Permite controlar excepciones y responder de forma ordenada',
      'Evita definir transacciones',
    ],
    correctIndex: 2,
  },
  {
    id: 'gbd-ud78-evaluable-test2-16',
    text: '¿Qué estructura permite ejecutar una lógica alternativa según varios valores posibles?',
    options: ['CASE', 'GRANT', 'CURSOR', 'INDEX'],
    correctIndex: 0,
  },
  {
    id: 'gbd-ud78-evaluable-test2-17',
    text: '¿Cuál de las siguientes afirmaciones es verdadera acerca de los parámetros en un procedimiento almacenado en SQL?',
    options: [
      'Los parámetros pueden ser de entrada, salida o ambas.',
      'Los parámetros solo pueden ser de tipo entero o cadena de caracteres.',
      'Los parámetros son obligatorios en los procedimientos almacenados.',
      'Ninguna de las opciones anteriores',
    ],
    correctIndex: 0,
  },
  {
    id: 'gbd-ud78-evaluable-test2-18',
    text: '¿Qué normativa europea regula la protección de datos personales?',
    options: [
      'Modelo ANSI/SPARC',
      'Reglamento General de Protección de Datos (RGPD)',
      'Protocolo FTP',
      'SQL-92',
    ],
    correctIndex: 1,
  },
  {
    id: 'gbd-ud78-evaluable-test2-19',
    text: '¿Qué técnica protege la información al viajar entre cliente y servidor?',
    options: [
      'Clave primaria',
      'Cifrado de datos en tránsito',
      'Trigger DML',
      'Fragmentación vertical',
    ],
    correctIndex: 1,
  },
  {
    id: 'gbd-ud78-evaluable-test2-20',
    text: '¿Qué debe devolver una función definida por el usuario?',
    options: [
      'Un permiso global',
      'Un usuario nuevo',
      'Una copia de seguridad',
      'Un valor o una tabla, según su tipo',
    ],
    correctIndex: 3,
  },
];
