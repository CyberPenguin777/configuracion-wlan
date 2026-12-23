# Guion de exposición sobre redes WLAN

Los números coinciden con el contador de la [presentación](index.html). Selecciona un apartado para ampliar su imagen. Pulsa Esc para volver.

## 1. Configuración de redes inalámbricas

Pregunta qué puede fallar si un teléfono muestra buena señal y aun así no abre una página. Sigue la ruta del equipo hasta internet en el diagrama. Conserva las respuestas para el ejercicio final.

## 2. Del equipo a internet

Pide al grupo que ubique el punto donde termina el enlace de radio. En casa, el punto de acceso suele compartir la carcasa con el router. En un edificio puede estar instalado en el techo de un aula.

## 3. El router doméstico

Señala los puertos LAN y WAN en la imagen. Pregunta dónde conectarían una impresora por cable y dónde conectarían el módem. Después identifica la dirección que los clientes usan como puerta de enlace.

## 4. Primer acceso al router

Antes de cambiar la dirección de administración, anota la actual. Si cambia la subred, vuelve a conectar el equipo y comprueba qué dirección recibió. Explica por qué la sesión anterior dejó de responder.

## 5. Dirección de gestión y acceso seguro

Compara la dirección del panel de gestión con la del cliente. Para el ejemplo, usa una red 192.168.10.0/24. Pide al grupo que proponga un rango que deje sitio para las impresoras con dirección fija.

## 6. Nombre de red y radio

Muestra dónde se escribe el SSID. Después cambia la pregunta de qué red elegir a qué canal utilizar. Dos puntos de acceso pueden anunciar el mismo nombre y trabajar en canales distintos.

## 7. Redes en malla

Dibuja el enlace del teléfono al nodo de malla y el enlace de ese nodo hacia la red. Pregunta en cuál de los dos tramos podría haber congestión si el teléfono está al lado del nodo.

## 8. Traducción de direcciones y prioridad

Plantea una videollamada que se entrecorta durante una descarga. Distingue la función que permite compartir una dirección pública de la que decide qué paquetes salen primero.

## 9. El controlador inalámbrico

Sigue en el esquema el enlace entre un AP y el controlador. Distingue el cable conectado al switch de la interfaz lógica que identifica el tráfico de los alumnos.

## 10. Estado del controlador

Abre el resumen del controlador y compara el número de puntos de acceso registrados con el esperado. Si falta uno, revisa primero si recibió una dirección de gestión.

## 11. Crear una WLAN en el controlador

Distingue el nombre interno del perfil del SSID visible. Recorre las pantallas y comprueba en un cliente de prueba que la dirección obtenida pertenece a la red prevista.

## 12. Autenticación con WPA2

Pregunta cómo retirar el acceso a una sola persona sin cambiar las credenciales de todos los demás. Usa ese caso para explicar la diferencia entre una clave compartida y una cuenta individual.

## 13. VLAN y asignación de direcciones

Usa la VLAN 5 como ejemplo. Si el cliente recibe una dirección de otra subred, revisa la asociación de la WLAN con su interfaz. Si no recibe ninguna, sigue la solicitud DHCP hasta el servidor.

## 14. Supervisión de la WLAN

Compara el estado de un cliente con las cifras del punto de acceso. Una caída en un solo equipo requiere una prueba distinta de una caída simultánea en toda el aula.

## 15. Cómo aislar una falla

Pide al grupo una hipótesis que se pueda descartar con una prueba. Si solo falla un teléfono, comparar su configuración con la de otro que sí funciona aporta más información que reiniciar todo el laboratorio.

## 16. Un cliente sin dirección válida

Presenta un equipo con 169.254.8.12 y otro con una dirección válida en la misma WLAN. Pide una prueba que permita distinguir una falla del cliente de un problema del servicio DHCP.

## 17. Una conexión lenta

Repite una transferencia local cerca y lejos del AP. Mantén el mismo equipo y el mismo archivo. Compara los resultados antes de decidir si hace falta mover el punto de acceso.

## 18. Práctica en Packet Tracer

Usa una cuenta de prueba para conectar PC-A. Verifica primero la autenticación de Bob y luego la concesión de la VLAN 5. Registra ambas evidencias por separado.

## 19. Comprobación de la configuración

Pregunta qué evidencia falta si el WLC muestra la WLAN habilitada y el teléfono aún no ve su nombre. Revisa si el AP del aula recibió el perfil y si la banda es compatible con el equipo.

## 20. Cómo interpretar los resultados

Vuelve al teléfono del inicio. Si ya recibió una dirección válida, comprueba el acceso a la puerta de enlace. Distingue una falla de resolución de nombres de una interrupción del enlace externo.

## 21. Pregunta de cierre

Pide que cada respuesta incluya una observación verificable. Si la conexión funciona en otro edificio, compara primero los AP de ambas zonas y la VLAN que recibe al cliente.
