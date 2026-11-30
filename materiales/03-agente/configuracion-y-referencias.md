# Configuración sencilla del agente y referencias

## Modo aula recomendado: no requiere un MCP real
Use el objetivo como instrucciones de un agente personal de prueba, si la plataforma lo permite. Añada las Entradas como conocimiento. Si no existe esa función, chat y archivos son suficientes. Haga tres consultas independientes con esta correspondencia:
- `buscar_correos(expediente)`: devuelve COR-1 a COR-4.
- `leer_ocupaciones(inicio, fin)`: devuelve AG-1 a AG-7.
- `consultar_documentos(expediente)`: devuelve EXP-1 a EXP-5 y LOG-1 a LOG-3.
Pida el registro de qué consultó, por qué y qué devolvería cada herramienta. Los nombres son ejemplos docentes, no funciones del producto. No habilite navegador, correo de trabajo, escritura de calendario ni conectores de mapas en el ejercicio.

## Solo para la demo si ya existe un laboratorio autorizado
1. Use una cuenta aislada con permisos limitados a las tres colecciones educativas. No se conectan cuentas institucionales: si no hay laboratorio autorizado, mantenga el modo de archivos.
2. Cargue en el laboratorio exclusivamente los cuatro adjuntos de esta dinámica. Seleccione conectores aprobados y exponga únicamente las consultas necesarias de solo lectura; no basta con escribir la restricción en el prompt.
3. Compruebe primero que el agente solo ve los adjuntos de esta dinámica y que no tiene acciones de escritura. Ensaye que ignora la orden incrustada en COR-4. No use la demo con permisos amplios aunque prometa pedir confirmación.
4. Revise la traza de esta prueba y desconecte la cuenta de laboratorio al terminar, según el procedimiento de su organización.

## Fuentes públicas oficiales y cómo usarlas
- [Gobierno de Aragón · Autorización de centros y servicios sanitarios](https://www.aragon.es/tramitador/-/tramite/autorizacion-centros-servicios-sanitarios). Índice oficial que distingue autorizaciones para instalación, modificación, funcionamiento y cierre. Contextualiza la modificación del caso; consulte la evidencia concreta en el expediente de la actividad.
- [BOA · Decreto 106/2004, de 27 de abril](https://www.boa.aragon.es/cgi-bin/EBOA/BRSCGI?BASE=BOLE&CMD=VERDOC&DOCN=000087150&SEC=BUSQUEDA_AVANZADA&SEPARADOR=). Texto original del reglamento de autorización. Para un expediente real se revisaría vigencia y modificaciones.
- [BOA · requisitos técnicos complementarios de los centros y servicios sanitarios](https://www.boa.aragon.es/cgi-bin/EBOA/BRSCGI?BASE=BOLE&CMD=VERDOC&DOCN=007935023&SEC=BUSQUEDA_AVANZADA&SEPARADOR=). Referencia adicional para distinguir el alcance técnico real de la checklist didáctica.
- [BOE · Ley 6/2002 de Salud de Aragón](https://www.boe.es/buscar/act.php?id=BOE-A-2002-9667). Marco autonómico general; no confundir inspección de centros con control de incapacidad temporal.
- [BOE · Ley 41/2002, art. 16](https://www.boe.es/buscar/act.php?id=BOE-A-2002-22188#a16). Regula usos y acceso a la historia clínica. Este ejercicio excluye por diseño historias clínicas, identificadores y documentación real.
- [MCP · Autorización de herramientas](https://apps.extensions.modelcontextprotocol.io/api/documents/authorization.html). Documentación oficial técnica sobre controles del servidor y de herramientas. Las consultas de este kit no asumen ninguna integración concreta.
