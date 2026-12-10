---
title: Personas, nómina y roles
description: Cómo cargar y corregir la nómina, dar roles, desvincular a quien se va y manejar el código de invitación desde el panel web.
---

Todo esto está en el panel web, en **Mi institución**. La nómina es la base: nadie se puede unir a la institución si no está en ella.

## La nómina

La nómina es la lista de todas las personas de la institución: estudiantes, docentes y administración. Cuando alguien se une desde la app, HaNet busca su correo institucional en la nómina y le envía un link a ese correo. Al abrirlo, su cuenta queda en la institución, en el curso que dice la nómina.

### El formato

Una persona por fila, con estas cinco columnas en este orden:

| Columna | Ejemplo | Notas |
| --- | --- | --- |
| RUT | `12.345.678-5` | Con o sin puntos y guion. Es lo que identifica a cada persona. |
| Nombres | `Camila Andrea` | |
| Apellidos | `Rojas Pérez` | |
| Curso | `Segundo Medio K` | Escrito igual en todas las filas del curso. Docentes y administración van con el curso `Docente`. |
| Correo institucional | `crojas@tuinstitucion.cl` | El correo que la persona puede abrir. |

### Cargarla

1. En tu planilla (Excel o Sheets), selecciona las filas con las cinco columnas y cópialas.
2. En **Mi institución → Cargar nómina**, pégalas en el cuadro.
3. Revisa la vista previa: muestra cómo se leyeron las primeras filas. Si un dato quedó en otra columna, corrige la planilla.
4. Carga. El panel dice cuántas personas se cargaron y cuáles filas se rechazaron y por qué (RUT no válido, faltan nombres o apellidos, falta el curso o correo no válido).

Se pueden cargar hasta **2.000 filas por vez**. Si tu institución tiene más, cárgala en partes.

### Qué pasa al volver a cargarla

- Una fila con un RUT que ya estaba **actualiza** sus datos (nombre, curso, correo).
- Una fila nueva **agrega** a esa persona.
- Las personas que no vienen en la carga **siguen** en la nómina: cargar una lista corta no borra a nadie.

:::caution[El curso de una cuenta ya vinculada]
Cambiar el curso en la nómina **no cambia el curso de una cuenta que ya está vinculada**. Para que un estudiante pase a otro curso: corrige su fila y vuelve a cargarla, desvincúlalo en Personas y roles y pídele que abra la app: HaNet le pide vincular otra vez su correo institucional y entra al curso nuevo. Si tenía un rol distinto de Estudiante, vuelve a dárselo.
:::

La nómina tiene datos de menores de edad. Guárdala en un lugar privado y compártela solo con el equipo de HaNet, por un medio privado.

## Personas y roles

**Mi institución → Personas y roles** muestra a todas las personas de la nómina. Puedes filtrar por **Vinculadas**, **Sin vincular** y **Bloqueadas**, y buscar por nombre, curso, correo o rol. La barra de arriba muestra cuántas ya se unieron.

### Dar un rol

1. Toca a la persona.
2. Elige el rol: **Estudiante**, **Directiva**, **CEE** o **Profesor** (docente).
3. Guarda. La persona recibe una alerta de seguridad con el cambio y su app toma el rol nuevo al volver a abrirla.

| Rol | Para quién |
| --- | --- |
| Estudiante | Todo estudiante. Es el rol con el que cada persona se une. |
| Directiva | La directiva de un curso. Edita el Calendar y el horario de su curso. |
| CEE | El Centro de Estudiantes. Eventos, avisos, aniversario y directivas. |
| Profesor | Docentes. Halls, evaluaciones, tareas y notas. |
| Admin | Lo asigna el equipo de HaNet. |

- No puedes cambiar tu propio rol.
- El rol de una persona con Admin lo cambia el equipo de HaNet.
- El CEE también puede nombrar Directivas desde su panel (solo Estudiante ⇄ Directiva).
- Qué puede hacer cada rol: [Roles y permisos](../../roles/).

### Quienes todavía no se unen

Solo se le puede dar rol a alguien que ya se unió. Si una persona del equipo aparece **Sin vincular**, pídele que se una desde la app y después dale su rol. Si al preparar la institución el equipo de HaNet le dejó un rol esperando, la lista lo muestra como "Admin al unirse" (u otro rol) y lo recibe al vincularse.

### Desvincular a quien se va

1. Toca a la persona y elige **Desvincular**.
2. Confirma.

Su HaNet ID sigue existiendo, pero queda fuera de la institución: pierde el acceso a su curso, sus clases y todo lo de la institución, y recibe una alerta. Su fila sigue en la nómina, así que podría volver a vincularse con el link a su correo. Si no debe volver, corrige o quita su correo de la planilla antes de volver a cargarla, o escríbenos para sacarla.

A una persona con Admin la desvincula el equipo de HaNet. **Bloquear** una cuenta (por ejemplo, por romper los términos) también lo hace el equipo de HaNet.

## El código de invitación

Son cuatro palabras que cada persona escribe en la app al unirse, antes de vincular su correo. Solo prueba que la persona viene de tu institución: igual tiene que estar en la nómina.

- En **Mi institución → Código de invitación**, toca **Cambiar código**. El código anterior deja de funcionar al instante; quienes ya se unieron siguen igual.
- **Anota las palabras en ese momento**: por seguridad no se pueden volver a ver. Si las pierdes, genera otras.
- Compártelo en clases o por canales internos, nunca en redes públicas.
- Quien se equivoca 5 veces seguidas debe esperar 15 minutos.
