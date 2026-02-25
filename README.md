🚀 Continuidad del proyecto TP Veterinario

Se desarrolló un frontend básico para dar continuidad al proyecto tp_veterinario, permitiendo probar el flujo de autenticación y el acceso a endpoints protegidos.

Se incluye además el dump de la base de datos para facilitar la puesta en marcha del entorno.

🗄️ Base de datos

Se proporciona un dump completo de la base de datos.

Credenciales MySQL

Usuario: root

Contraseña: root123

🔐 Acceso de prueba al sistema

Para pruebas de autenticación desde el frontend:

Usuario: erod@patitasfelices.vet

Contraseña: curso123

El password se encuentra protegido dentro de la sesión una vez autenticado el usuario.

🔗 Pruebas de API con Insomnia

También es posible interactuar con el backend mediante Insomnia u otro cliente HTTP.

Endpoints disponibles

Login
http://localhost:3000/api/auth/login

Consultar dueño
http://localhost:3000/api/protected/duenos

Actualizar dueño (ejemplo ID 4)
http://localhost:3000/api/protected/duenos/4

Eliminar dueño (ejemplo ID 4)
http://localhost:3000/api/protected/duenos/4

Los endpoints protegidos requieren autenticación previa.

⚠️ Estado del desarrollo

Por limitaciones en conocimientos de frontend, no se logró completar el ciclo completo de interacción visual, pero el backend y la autenticación funcionan correctamente para pruebas mediante cliente HTTP.

Desarrollado por Elugo
