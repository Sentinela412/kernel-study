import { Question } from '../types';

export const IAW_UD7_UD8_QUESTIONS: Question[] = [
  {
    id: 'iaw-ud7-ud8-evaluable-1',
    text: '¿Qué diferencia básica hay entre una función escalar y una función de tabla?',
    options: [
      'La de tabla siempre modifica datos',
      'La escalar devuelve un valor; la de tabla devuelve un conjunto tabular',
      'La escalar no puede usarse en SQL',
      'Ambas eliminan cursores',
    ],
    correctIndex: 1,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-2',
    text: '¿Qué riesgo reduce aplicar roles en vez de permisos individuales dispersos?',
    options: [
      'El uso de copias de seguridad',
      'La necesidad de autenticación',
      'El tamaño de los índices',
      'Errores de administración y privilegios inconsistentes',
    ],
    correctIndex: 3,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-3',
    text: 'En SQL Server, ¿qué comandos y en qué orden se utilizan para manipular un cursor?',
    options: [
      'BEGIN, OPEN, FETCH, CLOSE, END',
      'Ninguna de las opciones anteriores',
      'FETCH, OPEN, DEALLOCATE',
      'DECLARE, OPEN, FETCH, CLOSE, DEALLOCATE',
    ],
    correctIndex: 3,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-4',
    text: 'Los términos Bulk Copy o Bulk Insert hacen referencia a',
    options: [
      'Operaciones de importación o exportación masiva de registros.',
      'Ninguna de las opciones anteriores',
      'Creación de copias de seguridad.',
      'Creación de usuarios y permisos para transferencias de datos.',
    ],
    correctIndex: 0,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-5',
    text: '¿Qué técnica protege la información al viajar entre cliente y servidor?',
    options: ['Cifrado de datos en tránsito', 'Fragmentación vertical', 'Clave primaria', 'Trigger DML'],
    correctIndex: 0,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-6',
    text: '¿Qué diferencia hay entre un script externo y un procedimiento almacenado?',
    options: [
      'Ambos son siempre triggers',
      'El script se guarda como archivo; el procedimiento queda almacenado y ejecutable en el SGBD',
      'El script nunca puede tener SQL',
      'El procedimiento solo contiene comentarios',
    ],
    correctIndex: 1,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-7',
    text: '¿Qué comando SQL se puede utilizar para llamar a una función de usuario?',
    options: [
      'EXECUTE FUNCTION',
      'Ninguna de las opciones anteriores',
      'CALL FUNCTION',
      'SELECT nombre_función(parámetros);',
    ],
    correctIndex: 3,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-8',
    text: '¿Qué debe devolver una función definida por el usuario?',
    options: [
      'Una copia de seguridad',
      'Un valor o una tabla, según su tipo',
      'Un usuario nuevo',
      'Un permiso global',
    ],
    correctIndex: 1,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-9',
    text: '¿Qué comando ejecuta un procedimiento almacenado en SQL Server?',
    options: ['OPEN PROCEDURE', 'RUN TABLE', 'EXEC o EXECUTE', 'SELECT FUNCTION ONLY'],
    correctIndex: 2,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-10',
    text: '¿Qué diferencia existe entre autenticación y autorización?',
    options: [
      'No existe diferencia',
      'La autorización verifica contraseñas y la autenticación cifra',
      'Ambas significan crear copias',
      'La autenticación verifica la identidad y la autorización determina los permisos',
    ],
    correctIndex: 3,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-11',
    text: '¿Qué instrucción concede un privilegio a un usuario o rol?',
    options: ['ROLLBACK', 'DENY', 'GRANT', 'REVOKE'],
    correctIndex: 2,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-12',
    text: '¿Qué comando ejecuta normalmente un procedimiento almacenado en MySQL?',
    options: ['TRIGGER', 'CALL', 'EXECUTE VIEW', 'FETCH'],
    correctIndex: 1,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-13',
    text: '¿Qué comando se utiliza para eliminar un procedimiento almacenado en SQL?',
    options: ['DELETE PROCEDURE', 'DROP PROCEDURE', 'Ninguna de las opciones anteriores', 'REMOVE PROCEDURE'],
    correctIndex: 1,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-14',
    text: '¿Qué ventaja tiene capturar errores con TRY...CATCH en SQL Server?',
    options: [
      'Desactiva todos los bloqueos',
      'Evita definir transacciones',
      'Permite controlar excepciones y responder de forma ordenada',
      'Crea tablas automáticamente',
    ],
    correctIndex: 2,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-15',
    text: '¿Qué técnica protege datos aunque alguien acceda al soporte físico de almacenamiento?',
    options: ['Cifrado de datos en reposo', 'SELECT DISTINCT', 'JOIN interno', 'Normalización'],
    correctIndex: 0,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-16',
    text: '¿Qué estructura repite instrucciones mientras se cumple una condición?',
    options: ['FOREIGN KEY', 'WHILE', 'DROP', 'SELECT DISTINCT'],
    correctIndex: 1,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-17',
    text: '¿Qué técnica permite mover grandes cantidades de filas de forma eficiente?',
    options: [
      'Creación de vistas',
      'Importación o exportación masiva',
      'Consulta fila a fila manual',
      'Normalización',
    ],
    correctIndex: 1,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-18',
    text: '¿Qué herramientas de SQL Server se utilizan para procesos de integración y transferencia de datos?',
    options: ['HTML y CSS', 'DDL y DCL', 'DTS o SSIS', 'DNS y DHCP'],
    correctIndex: 2,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-19',
    text: '¿Qué copia contiene los cambios realizados desde la última copia de cualquier tipo?',
    options: ['Copia incremental', 'Copia diferencial', 'Copia completa', 'Copia de esquema'],
    correctIndex: 0,
  },
  {
    id: 'iaw-ud7-ud8-evaluable-20',
    text: '¿Qué tipo de backup facilita recuperar con rapidez toda la base, pero consume más espacio?',
    options: ['Exportación CSV parcial', 'Copia completa', 'Copia diferencial', 'Copia incremental'],
    correctIndex: 1,
  },
];
