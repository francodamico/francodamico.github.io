/**
 * FORMACIÓN ACADÉMICA, CURSOS Y TRABAJOS PRÁCTICOS
 * ------------------------------------------------------------
 * Para sumar un curso nuevo, copiá un bloque de `courses` y cambiá los datos.
 * Para sumar un trabajo práctico, copiá un bloque de `coursework`:
 * cada trabajo genera su propia página automáticamente.
 * Los campos opcionales que dejes vacíos simplemente no se muestran.
 */
import type { L, LL } from '../i18n';

export type Status = 'completed' | 'in-progress' | 'upcoming';

export const degree = {
  title: { es: 'Técnico Superior en Análisis de Sistemas', en: 'Higher Technical Degree in Systems Analysis' } satisfies L,
  short: { es: 'Analista de Sistemas', en: 'Systems Analyst' } satisfies L,
  institution: 'ISIV',
  period: '2025 – 2027',
  /** Estado de cada año. Cuando apruebes un año, cambiá su estado a 'completed'. */
  years: [
    { label: { es: 'Primer año', en: 'First year' }, status: 'completed' },
    { label: { es: 'Segundo año', en: 'Second year' }, status: 'completed' },
    { label: { es: 'Tercer año', en: 'Third year' }, status: 'upcoming', note: { es: 'A cursar en 2027', en: 'Scheduled for 2027' } },
  ] as { label: L; status: Status; note?: L }[],
  /** Cuando tengas el promedio oficial, escribilo entre comillas, por ejemplo '8,50'. */
  average: '8,40',
  areas: {
    es: ['Fundamentos de programación', 'Lógica y algoritmos', 'Programación en Python', 'Visual Basic .NET y Windows Forms', 'Bases de datos I y II', 'Arquitectura de computadoras', 'Sistemas de información'],
    en: ['Programming fundamentals', 'Logic and algorithms', 'Python programming', 'Visual Basic .NET and Windows Forms', 'Databases I and II', 'Computer architecture', 'Information systems'],
  } satisfies LL,
};

export const secondary = [
  {
    title: { es: 'Itinerario formativo «Asistencia en Informática»', en: 'IT Assistance training track' } satisfies L,
    institution: 'Escuela de Educación Secundaria N.º 2 — Capitán Sarmiento',
    period: '2014 – 2016',
  },
  {
    title: { es: 'Bachiller en Ciencias Naturales', en: 'High school diploma in Natural Sciences' } satisfies L,
    institution: 'Escuela de Educación Secundaria N.º 2 — Capitán Sarmiento',
    period: '2011 – 2016',
  },
];

export type Course = {
  name: L;
  institution: string;
  status: Status;
  date?: string;
  /** Texto del estado, por ejemplo 'Finaliza en diciembre de 2026'. Si falta, se usa el estado. */
  statusLabel?: L;
  /** Lo que aprendiste (o, en un grupo de cursos, la lista de cursos). */
  learned: LL;
  /** Título de la lista `learned` (por defecto: "Contenidos"). */
  listTitle?: L;
  /** Nota aclaratoria (por ejemplo, prácticas formativas). */
  note?: L;
  /** Ruta del certificado dentro de /public, por ejemplo 'certificados/help-desk.pdf'. */
  certificate?: string;
  /** true si aprobaste pero la institución no entrega certificado. */
  noCertificate?: boolean;
  featured?: boolean;
};

export const courses: Course[] = [
  {
    name: { es: 'Help Desk', en: 'Help Desk' },
    institution: 'UTN — Universidad Tecnológica Nacional',
    status: 'completed',
    date: '2026',
    featured: true,
    listTitle: { es: 'Prácticas de mesa de ayuda Nivel 1', en: 'Tier 1 service desk practice' },
    learned: {
      es: [
        'Atención al usuario y registro de incidencias mediante tickets',
        'Diagnóstico inicial y clasificación por tipo y prioridad',
        'Resolución en primer nivel cuando corresponde',
        'Derivación (escalamiento) a Nivel 2 con la información necesaria',
        'Seguimiento del caso y comunicación clara con el usuario',
        'Verificación de la solución y cierre del ticket',
      ],
      en: [
        'User support and incident logging through tickets',
        'Initial diagnosis and classification by type and priority',
        'First-level resolution when appropriate',
        'Escalation to Tier 2 with the information needed',
        'Case follow-up and clear communication with the user',
        'Solution verification and ticket closure',
      ],
    },
    note: {
      es: 'Durante el curso resolví casos simulados en los que los instructores —con más de 13 años de experiencia en soporte— representan a usuarios con incidencias reales: atendí, diagnostiqué, resolví o derivé a Nivel 2 y cerré cada ticket. Es práctica formativa, no experiencia laboral.',
      en: 'During the course I handled simulated cases in which instructors — with over 13 years of support experience — play users with real-world incidents: I took each ticket, diagnosed it, solved it or escalated it to Tier 2, and closed it. This is training practice, not work experience.',
    },
  },
  {
    name: { es: 'Ruta de Desarrollo Web y Fundamentos', en: 'Web Development & Fundamentals path' },
    institution: 'Platzi',
    status: 'completed',
    date: '2019 – 2025',
    listTitle: { es: 'Cursos aprobados', en: 'Courses passed' },
    learned: {
      es: ['Frontend Developer', 'Asincronismo con JavaScript', 'Fundamentos de Bases de Datos', 'Arquitectura de Computadoras', 'Configuración de Entorno de Desarrollo (Windows, Linux y macOS)', 'Excel Avanzado — Análisis de Datos', 'Microsoft Word Avanzado'],
      en: ['Frontend Developer', 'Asynchronous JavaScript', 'Database Fundamentals', 'Computer Architecture', 'Development Environment Setup (Windows, Linux and macOS)', 'Advanced Excel — Data Analysis', 'Advanced Microsoft Word'],
    },
  },
  {
    name: { es: 'WordPress: sitios web y tiendas online', en: 'WordPress: websites and online stores' },
    institution: 'Curso de WordPress',
    status: 'completed',
    noCertificate: true,
    learned: {
      es: ['Fundamentos y gestión de sitios web', 'Diseño y personalización con temas y plugins', 'Creación de tiendas online con WooCommerce'],
      en: ['Website fundamentals and management', 'Design and customization with themes and plugins', 'Online stores with WooCommerce'],
    },
  },
];

/** TRABAJOS PRÁCTICOS: cada uno tiene su propia subpágina. */
export type Coursework = {
  slug: string;
  name: L;
  /** Nombre corto del sistema, si tiene. */
  product?: string;
  kind: L;
  year?: string;
  summary: L;
  context?: L;
  problem?: L;
  solution?: L;
  features?: LL;
  tech: string[];
  /** Pruebas que se pueden hacer para comprobar que funciona. */
  tests?: LL;
  /** Cómo ejecutarlo. */
  run?: LL;
  /** Fragmento de código o de la base de datos para mostrar. */
  snippet?: { title: L; lang: string; code: string };
  /** Repositorio público con el código. */
  code?: string;
  /** Demo ejecutable en el navegador (solo programas de consola en Python). */
  demo?: { type: 'python'; file: string; files?: Record<string, string> };
  images?: { src: string; alt: L; width: number; height: number }[];
};

export const coursework: Coursework[] = [
  {
    slug: 'gestor-de-tareas',
    name: { es: 'Gestor de tareas', en: 'Task manager' },
    kind: { es: 'Trabajo final · Python', en: 'Final project · Python' },
    year: '2026',
    summary: {
      es: 'Programa de consola para organizar tareas: agregar, completar, eliminar, listar y ver un resumen, con guardado en archivo CSV. Se puede probar desde esta misma página.',
      en: 'Console program to organize tasks: add, complete, delete, list and summarize, saving to a CSV file. You can try it right on this page.',
    },
    problem: {
      es: 'Construir un gestor de tareas por consola que conserve la información entre una ejecución y otra, valide todo lo que ingresa el usuario y nunca se detenga por un dato mal cargado.',
      en: 'Build a console task manager that keeps data between runs, validates every user input and never crashes because of bad input.',
    },
    solution: {
      es: 'Un programa modular, con una función por responsabilidad, que lee y escribe las tareas en un archivo CSV con el módulo csv de Python y maneja los errores de archivo y de entrada sin cortar la ejecución.',
      en: 'A modular program, with one function per responsibility, that reads and writes tasks to a CSV file using Python’s csv module and handles file and input errors without stopping.',
    },
    features: {
      es: ['Menú principal con 5 operaciones', 'Validación de títulos vacíos y duplicados (sin distinguir mayúsculas)', 'Tareas agrupadas en pendientes y completadas', 'Confirmación antes de eliminar', 'Opción 0 para cancelar cualquier selección', 'Persistencia en CSV y manejo de errores de lectura y escritura'],
      en: ['Main menu with 5 operations', 'Validation of empty and duplicate titles (case-insensitive)', 'Tasks grouped into pending and completed', 'Confirmation before deleting', 'Option 0 to cancel any selection', 'CSV persistence and read/write error handling'],
    },
    tech: ['Python 3', 'csv', 'Visual Studio Code'],
    run: {
      es: ['Instalar Python 3.', 'Descargar el repositorio.', 'Ejecutar: python FrancoDamico_GestorTareas.py'],
      en: ['Install Python 3.', 'Download the repository.', 'Run: python FrancoDamico_GestorTareas.py'],
    },
    code: 'https://github.com/francodamico/gestor-de-tareas-python',
    demo: { type: 'python', file: 'demos/gestor-de-tareas/FrancoDamico_GestorTareas.py', files: { 'FrancoDamicoListaTareas.csv': 'titulo,descripcion,completada\n' } },
  },
  {
    slug: 'lavafacil-express',
    name: { es: 'Sistema de turnos para lavadero de autos', en: 'Car wash booking system' },
    product: 'LavaFácil Express',
    kind: { es: 'Trabajo final · Visual Basic .NET', en: 'Final project · Visual Basic .NET' },
    year: '2026',
    summary: {
      es: 'Aplicación de escritorio para registrar y administrar los turnos de un lavadero de autos, con validaciones de datos argentinas y agenda de turnos.',
      en: 'Desktop application to book and manage car wash appointments, with Argentine data validation and an appointment calendar.',
    },
    problem: {
      es: 'Un lavadero necesita registrar turnos sin errores de carga: nombre del cliente, patente, servicio, fecha y hora, y poder consultarlos o eliminarlos de forma simple.',
      en: 'A car wash needs to book appointments without data-entry mistakes — customer name, license plate, service, date and time — and to review or delete them easily.',
    },
    solution: {
      es: 'Una aplicación Windows Forms con tres pantallas (principal, nuevo turno y agenda), una clase Turno y una lista compartida enlazada a la interfaz, con validaciones antes de confirmar cada turno.',
      en: 'A Windows Forms application with three screens (home, new appointment and calendar), a Turno class and a shared list bound to the interface, validating everything before each booking is confirmed.',
    },
    features: {
      es: ['Validación de nombre sin números', 'Patentes argentinas en formato ABC123 y AB123CD', 'Rechazo de fechas y horas pasadas', 'Agenda con detalle del turno al hacer doble clic', 'Eliminación con confirmación y contador de turnos', 'Ayudas (ToolTips), atajo Esc y botones con efecto al pasar el cursor', 'Ilustración del lavadero dibujada por código con GDI+'],
      en: ['Name validation (no digits)', 'Argentine license plates in ABC123 and AB123CD formats', 'Past dates and times rejected', 'Calendar with appointment details on double-click', 'Deletion with confirmation and appointment counter', 'ToolTips, Esc shortcut and hover effects on buttons', 'Car wash illustration drawn in code with GDI+'],
    },
    tech: ['Visual Basic .NET', 'Windows Forms', '.NET Framework 4.8', 'Visual Studio'],
    tests: {
      es: ['Confirmar con el nombre vacío', 'Ingresar un número en el nombre', 'Probar una patente incorrecta y después ABC123', 'Elegir una fecha pasada', 'Registrar dos turnos y verlos en la agenda', 'Eliminar un turno y controlar que baje el total'],
      en: ['Confirm with an empty name', 'Type a number in the name', 'Try an invalid plate, then ABC123', 'Pick a past date', 'Book two appointments and check the calendar', 'Delete one and check the total goes down'],
    },
    run: {
      es: ['Abrir Franco_Damico_final_Lavadero.sln con Visual Studio (carga de trabajo «Desarrollo de escritorio de .NET»).', 'Presionar F5 para ejecutar.'],
      en: ['Open Franco_Damico_final_Lavadero.sln in Visual Studio (“.NET desktop development” workload).', 'Press F5 to run.'],
    },
    snippet: {
      title: { es: 'Clase Turno', en: 'Turno class' },
      lang: 'vbnet',
      code: `Public Class Turno
    Public Property NombreCliente As String
    Public Property Patente As String
    Public Property TipoServicio As String
    Public Property FechaHora As DateTime

    Public Function ObtenerDetalle() As String
        Return "Cliente: " & NombreCliente & Environment.NewLine &
               "Patente: " & Patente & Environment.NewLine &
               "Servicio: " & TipoServicio & Environment.NewLine &
               "Fecha: " & FechaHora.ToString("dd/MM/yyyy")
    End Function
End Class`,
    },
    code: 'https://github.com/francodamico/lavafacil-express-vbnet',
  },
  {
    slug: 'biblioteca',
    name: { es: 'Gestión de préstamos de una biblioteca', en: 'Library loan management' },
    kind: { es: 'Trabajo práctico · Visual Basic .NET + SQLite', en: 'Coursework · Visual Basic .NET + SQLite' },
    year: '2026',
    summary: {
      es: 'Aplicación de escritorio con base de datos para administrar libros, préstamos y devoluciones, con historial y control de integridad.',
      en: 'Desktop application with a database to manage books, loans and returns, with history and integrity checks.',
    },
    problem: {
      es: 'Una biblioteca necesita saber qué libros están disponibles, a quién se prestó cada uno y cuándo se devolvió, sin perder el historial ni permitir datos inconsistentes.',
      en: 'A library needs to know which books are available, who borrowed each one and when it was returned, without losing history or allowing inconsistent data.',
    },
    solution: {
      es: 'Una aplicación Windows Forms conectada a una base SQLite, con módulos separados para la conexión, los libros y los préstamos, consultas parametrizadas y reglas de negocio controladas también desde la base de datos.',
      en: 'A Windows Forms application connected to an SQLite database, with separate modules for connection, books and loans, parameterized queries and business rules also enforced by the database.',
    },
    features: {
      es: ['Alta, modificación, baja y búsqueda de libros por título o autor', 'Estado de cada libro calculado en la consulta (Disponible / Prestado)', 'Registro de préstamos y devoluciones con fecha del día', 'Filtro de préstamos pendientes resaltados', 'No permite eliminar libros con historial ni devolver dos veces', 'Consultas parametrizadas y mensajes claros ante errores de la base'],
      en: ['Add, edit, delete and search books by title or author', 'Book status computed in the query (Available / On loan)', 'Loan and return records dated automatically', 'Pending-loans filter with highlighting', 'Prevents deleting books with history and double returns', 'Parameterized queries and clear messages on database errors'],
    },
    tech: ['Visual Basic .NET', 'Windows Forms', 'SQLite', 'SQL', '.NET Framework 4.8', 'Visual Studio'],
    run: {
      es: ['Crear la carpeta C:\\data y copiar ahí BaseDeDatos\\biblioteca.db.', 'Abrir Biblioteca.sln con Visual Studio y ejecutar (Visual Studio restaura el paquete System.Data.SQLite automáticamente).'],
      en: ['Create the C:\\data folder and copy BaseDeDatos\\biblioteca.db into it.', 'Open Biblioteca.sln in Visual Studio and run it (Visual Studio restores the System.Data.SQLite package automatically).'],
    },
    snippet: {
      title: { es: 'Modelo de datos', en: 'Data model' },
      lang: 'sql',
      code: `CREATE TABLE Libros (
    IdLibro INTEGER PRIMARY KEY AUTOINCREMENT,
    Titulo  TEXT NOT NULL CHECK (length(trim(Titulo)) > 0),
    Autor   TEXT NOT NULL CHECK (length(trim(Autor)) > 0)
);

CREATE TABLE Prestamos (
    IdPrestamo      INTEGER PRIMARY KEY AUTOINCREMENT,
    IdLibro         INTEGER NOT NULL,
    NombreLector    TEXT NOT NULL CHECK (length(trim(NombreLector)) > 0),
    FechaPrestamo   TEXT NOT NULL,
    FechaDevolucion TEXT DEFAULT NULL,
    FOREIGN KEY (IdLibro) REFERENCES Libros(IdLibro) ON DELETE RESTRICT,
    CHECK (FechaDevolucion IS NULL OR FechaDevolucion >= FechaPrestamo)
);`,
    },
    code: 'https://github.com/francodamico/biblioteca-vbnet-sqlite',
  },
  {
    slug: 'mini-tienda',
    name: { es: 'Sistema de gestión para una mini tienda', en: 'Management system for a small shop' },
    product: 'Mini Tienda',
    kind: { es: 'Trabajo práctico integrador · C# + MySQL', en: 'Capstone coursework · C# + MySQL' },
    year: '2026',
    summary: {
      es: 'Aplicación de escritorio conectada a MySQL para administrar categorías, productos, clientes y ventas, con cálculo de totales, control de stock y validaciones en cada carga.',
      en: 'Desktop application connected to MySQL to manage categories, products, customers and sales, with automatic totals, stock control and validation on every entry.',
    },
    problem: {
      es: 'Una tienda minorista registra sus ventas en hojas de cálculo y no controla el stock. Necesita un sistema simple para llevar productos, categorías, clientes y ventas sin datos repetidos ni inconsistentes.',
      en: 'A small retail shop tracks sales in spreadsheets and has no stock control. It needs a simple system for products, categories, customers and sales, with no duplicate or inconsistent data.',
    },
    solution: {
      es: 'Una aplicación Windows Forms separada en capas: modelos que validan sus propios datos, clases de servicio que concentran el acceso a MySQL con consultas parametrizadas y transacciones, y formularios que solo muestran y reciben información.',
      en: 'A layered Windows Forms application: models that validate their own data, service classes that hold all MySQL access with parameterized queries and transactions, and forms that only display and collect information.',
    },
    features: {
      es: ['Alta, consulta, modificación y baja de categorías, productos, clientes y ventas', 'Venta con varios productos: el total se calcula solo y el stock se descuenta al guardar', 'No permite vender más unidades que el stock disponible', 'Toda la venta se guarda en una única transacción: si un paso falla, no cambia nada', 'Correo de cliente, nombre de categoría y nombre de producto sin repetidos', 'No deja eliminar una categoría con productos ni un cliente con ventas', 'Listado de productos con filas resaltadas según el stock', 'Si MySQL no responde, la aplicación lo explica y permite reintentar'],
      en: ['Create, read, update and delete for categories, products, customers and sales', 'Multi-product sales: the total is computed automatically and stock is deducted on save', 'Cannot sell more units than the stock available', 'The whole sale is saved in a single transaction: if a step fails, nothing changes', 'No duplicate customer emails, category names or product names', 'Prevents deleting a category with products or a customer with sales', 'Product list with rows highlighted by stock level', 'If MySQL is unreachable, the app explains why and lets you retry'],
    },
    tech: ['C#', 'Windows Forms', 'MySQL', 'SQL', '.NET 10', 'Visual Studio'],
    tests: {
      es: ['Guardar un producto con los campos vacíos', 'Crear un cliente con un correo que ya existe', 'Intentar vender más unidades que el stock', 'Registrar una venta y comprobar que baja el stock', 'Eliminar una categoría que tiene productos', 'Abrir la aplicación con MySQL apagado'],
      en: ['Save a product with empty fields', 'Create a customer with an email that already exists', 'Try to sell more units than the stock', 'Record a sale and check the stock goes down', 'Delete a category that has products', 'Open the application with MySQL stopped'],
    },
    run: {
      es: ['Ejecutar en MySQL el script 01 de la carpeta BaseDeDatos.', 'Escribir la contraseña de MySQL en el archivo Conexion.cs (carpeta Services).', 'Abrir MiniTienda.sln con Visual Studio y presionar F5.'],
      en: ['Run script 01 from the BaseDeDatos folder in MySQL.', 'Enter your MySQL password in the Conexion.cs file (Services folder).', 'Open MiniTienda.sln in Visual Studio and press F5.'],
    },
    snippet: {
      title: { es: 'Descuento de stock dentro de la transacción', en: 'Stock deduction inside the transaction' },
      lang: 'csharp',
      code: `foreach (DetalleVenta item in venta.Detalle)
{
    // FOR UPDATE bloquea la fila hasta terminar la transacción.
    mySqlCommand.Parameters.Clear();
    mySqlCommand.CommandText = "SELECT nombre, precio, stock FROM Producto WHERE id = @ID FOR UPDATE";
    mySqlCommand.Parameters.AddWithValue("@ID", item.ProductoId);
    reader = mySqlCommand.ExecuteReader();
    // ... se leen nombre, precio y stock ...

    if (item.Cantidad > stock)
    {
        throw new ReglaDeNegocioException("Stock insuficiente de \\"" + nombre + "\\".");
    }

    mySqlCommand.Parameters.Clear();
    mySqlCommand.CommandText = "UPDATE Producto SET stock = stock - @CANTIDAD WHERE id = @ID";
    mySqlCommand.Parameters.AddWithValue("@CANTIDAD", item.Cantidad);
    mySqlCommand.Parameters.AddWithValue("@ID", item.ProductoId);
    mySqlCommand.ExecuteNonQuery();
}`,
    },
    code: 'https://github.com/francodamico/minitienda-csharp-mysql',
    images: [
      { src: 'trabajos/mini-tienda/menu-principal.webp', alt: { es: 'Menú principal con el resumen del sistema', en: 'Main menu with the system summary' }, width: 608, height: 440 },
      { src: 'trabajos/mini-tienda/productos.webp', alt: { es: 'Listado de productos con filas resaltadas según el stock', en: 'Product list with rows highlighted by stock level' }, width: 713, height: 447 },
      { src: 'trabajos/mini-tienda/nueva-venta.webp', alt: { es: 'Registro de una venta con el total calculado', en: 'Recording a sale with the computed total' }, width: 639, height: 509 },
      { src: 'trabajos/mini-tienda/validacion.webp', alt: { es: 'Validación de campos obligatorios al cargar un producto', en: 'Required-field validation when adding a product' }, width: 713, height: 447 },
      { src: 'trabajos/mini-tienda/clientes.webp', alt: { es: 'Listado de clientes con buscador', en: 'Customer list with search' }, width: 654, height: 418 },
    ],
  },
];
