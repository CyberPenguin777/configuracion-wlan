const slidesData = [
    {
        "title": "Configuración de redes inalámbricas",
        "isCover": true,
        "content": [
            {
                "type": "card",
                "title": "Configuración de redes inalámbricas",
                "text": "Conmutación y enrutamiento de redes de datos<br>6.º C<br>Docente: Ing. Marvin Alejandro Arceo Alcocer",
                "details": "Pedro Antonio Cauich Pat<br>Gabriel Danneshe Corona Noh<br>Juan José Dzul Dzul<br>José Manuel Huh Puc",
                "image": "images/Topologia.png",
                "fullWidth": true
            }
        ]
    },
    {
        "title": "Del equipo a internet",
        "content": [
            {
                "type": "card",
                "title": "Dos redes para comparar",
                "text": "En casa, un router suele dar acceso inalámbrico a toda la vivienda. En un campus, varios puntos de acceso atienden distintas zonas.",
                "details": "Una red local inalámbrica (WLAN) conecta los dispositivos por radio. En el módulo 13 de Packet Tracer se puede comparar la configuración de un router doméstico con la de un controlador inalámbrico (WLC).",
                "image": "images/PracticaWireless.png"
            },
            {
                "type": "card",
                "title": "El enlace de radio",
                "text": "El teléfono se comunica con un punto de acceso (AP). Desde ahí, el tráfico puede continuar por cable.",
                "details": "En el esquema, localiza el cable que une el router con el módem. Si ese enlace falla, el teléfono aún puede comunicarse con otros equipos de su red local.",
                "image": "images/ImagenRouter.png"
            },
            {
                "type": "card",
                "title": "La red cableada",
                "text": "Recibir señal Wi-Fi indica que hay cobertura. El acceso a internet depende también del resto de la red.",
                "details": "Para distinguir un problema de radio de uno de conectividad, compara el acceso a un servicio local con el acceso a un sitio externo.",
                "image": "images/TopologiaSNMP.png"
            }
        ]
    },
    {
        "title": "El router doméstico",
        "content": [
            {
                "type": "card",
                "title": "Conexiones físicas",
                "text": "Los puertos LAN conectan equipos de la red local. El puerto WAN enlaza el router con el proveedor.",
                "details": "El punto de acceso integrado comunica los clientes inalámbricos con la LAN. Una impresora conectada por cable puede atenderlos si la configuración permite ese tráfico.",
                "image": "images/ImagenRouter.png"
            },
            {
                "type": "card",
                "title": "Direcciones de los clientes",
                "text": "El servicio DHCP puede asignar una dirección IP a cada equipo que se conecta.",
                "details": "La concesión suele incluir la puerta de enlace y el servidor DNS. La primera permite salir de la subred. El segundo traduce nombres de dominio a direcciones IP.",
                "image": "images/IPV4.png"
            }
        ]
    },
    {
        "title": "Primer acceso al router",
        "content": [
            {
                "type": "steps",
                "title": "Configuración de la red local",
                "steps": [
                    {
                        "n": 1,
                        "title": "Acceso",
                        "desc": "Consulta la puerta de enlace y abre la dirección de administración del equipo.",
                        "image": "images/IniciarSesion.png"
                    },
                    {
                        "n": 2,
                        "title": "Contraseña",
                        "desc": "Sustituye la contraseña de fábrica por una clave exclusiva para administrar el router.",
                        "image": "images/CambiarContraseña.png"
                    },
                    {
                        "n": 3,
                        "title": "Rango DHCP",
                        "desc": "Reserva las direcciones fijas fuera del intervalo que recibirán los clientes.",
                        "image": "images/ServidorDHCP.png"
                    },
                    {
                        "n": 4,
                        "title": "Dirección LAN",
                        "desc": "Si cambias la subred, ajusta el rango DHCP y vuelve a entrar por la nueva dirección.",
                        "image": "images/IPV4.png"
                    }
                ]
            }
        ]
    },
    {
        "title": "Dirección de gestión y acceso seguro",
        "content": [
            {
                "type": "card",
                "title": "Dirección del router",
                "text": "En una red 192.168.10.0/24, el router puede usar 192.168.10.1 y repartir direcciones de la .100 a la .199.",
                "details": "El intervalo deja otras direcciones para equipos con configuración fija. Antes de asignar una, comprueba que esté libre.",
                "image": "images/ImagenRouter.png"
            },
            {
                "type": "card",
                "title": "Sesión de administración",
                "text": "Usa HTTPS para proteger las credenciales durante el acceso al panel.",
                "details": "Comprueba que la dirección corresponda al equipo previsto. Si aparece una advertencia de certificado, verifica su origen antes de introducir la contraseña.",
                "image": "images/SesionWLC.png"
            }
        ]
    },
    {
        "title": "Nombre de red y radio",
        "content": [
            {
                "type": "card",
                "title": "Nombre de la red",
                "text": "El SSID identifica la red que aparece en la lista de conexiones del cliente.",
                "details": "Varios puntos de acceso pueden anunciar el mismo SSID. El nombre por sí solo no demuestra que una red sea de confianza.",
                "image": "images/ConfigurarSSID.png"
            },
            {
                "type": "card",
                "title": "Banda y canal",
                "text": "Los equipos cercanos que usan el mismo canal comparten tiempo de transmisión.",
                "details": "En 2.4 GHz, los canales 1, 6 y 11 son una opción habitual con un ancho de 20 MHz donde estén permitidos. Comprueba la ocupación antes de elegir.",
                "image": "images/InfoPuntoAcceso.png"
            },
            {
                "type": "card",
                "title": "Acceso por usuario",
                "text": "Una WLAN de campus puede pedir credenciales individuales en lugar de una clave compartida.",
                "details": "Con 802.1X, el equipo de red consulta al servidor RADIUS para decidir si permite el acceso. El canal de radio no determina los permisos del usuario.",
                "image": "images/RADIUS.png"
            }
        ]
    },
    {
        "title": "Redes en malla",
        "content": [
            {
                "type": "card",
                "title": "Cómo se conectan los nodos",
                "text": "En una malla, un nodo puede enviar el tráfico a través de otro para llegar a la red cableada.",
                "details": "Si los clientes y los enlaces entre nodos comparten el mismo canal, cada retransmisión consume parte del tiempo disponible.",
                "image": "images/RedMalla.png",
                "fullWidth": true
            },
            {
                "type": "card",
                "title": "Cambio de punto de acceso",
                "text": "Al caminar por el edificio, el cliente puede cambiar de punto de acceso y conservar el nombre de red.",
                "details": "El dispositivo suele decidir cuándo cambiar. La continuidad de una llamada depende de la cobertura y del tiempo que tarda en completar la transición.",
                "image": "images/RedMalla.png",
                "fullWidth": true
            }
        ]
    },
    {
        "title": "Traducción de direcciones y prioridad",
        "content": [
            {
                "type": "card",
                "title": "NAT y PAT",
                "text": "NAT traduce direcciones IP. Con PAT, varios equipos pueden compartir una dirección pública mediante puertos distintos.",
                "details": "El router registra la correspondencia entre cada conexión interna y el puerto externo. Así puede entregar las respuestas al cliente adecuado.",
                "image": "images/NATIPV4.png"
            },
            {
                "type": "card",
                "title": "Calidad de servicio",
                "text": "Cuando un enlace se satura, la calidad de servicio (QoS) permite dar prioridad al tráfico sensible al retraso.",
                "details": "Una llamada tolera peor una espera larga que una descarga. La prioridad cambia el orden de envío, pero la capacidad del enlace sigue siendo la misma.",
                "image": "images/Calidad.png"
            },
            {
                "type": "card",
                "title": "Reenvío de puertos",
                "text": "Una regla de reenvío dirige el tráfico que llega a un puerto externo hacia un servicio interno.",
                "details": "El destino debe conservar una dirección estable. Limita la regla al servicio necesario y revisa quién debe tener acceso.",
                "image": "images/ReenviarPuertos.png"
            }
        ]
    },
    {
        "title": "El controlador inalámbrico",
        "content": [
            {
                "type": "card",
                "title": "Función del WLC",
                "text": "El controlador distribuye la configuración a los puntos de acceso que administra.",
                "details": "Un cambio de política puede aplicarse a los AP asignados a la WLAN sin abrir una sesión de gestión en cada equipo.",
                "image": "images/WLC.png",
                "fullWidth": true
            },
            {
                "type": "card",
                "title": "Comunicación con los AP",
                "text": "CAPWAP transporta mensajes de control entre el punto de acceso y el WLC.",
                "details": "CAPWAP sucedió a LWAPP. Según el modo de operación, los datos del cliente pueden viajar por un túnel al controlador o salir por la red local del AP.",
                "image": "images/Topologia.png"
            },
            {
                "type": "card",
                "title": "Puertos e interfaces",
                "text": "Un puerto conecta el equipo al switch. Una interfaz lógica permite asociar el tráfico con una VLAN.",
                "details": "En el controlador de la práctica, la interfaz seleccionada para la WLAN determina la red virtual que recibe el tráfico del cliente.",
                "image": "images/ConfiguracionAvanzada.png"
            }
        ]
    },
    {
        "title": "Estado del controlador",
        "content": [
            {
                "type": "card",
                "title": "Panel de gestión",
                "text": "La dirección de administración permite consultar el estado del WLC desde un navegador.",
                "details": "Tras iniciar sesión, revisa cuántos AP están registrados. Un controlador accesible puede tener puntos de acceso fuera de servicio.",
                "image": "images/SesionWLC.png"
            },
            {
                "type": "card",
                "title": "Registro del AP",
                "text": "Busca el punto de acceso por su nombre y comprueba la dirección IP que recibió.",
                "details": "Si no aparece, verifica su alimentación y la conectividad con el controlador antes de modificar la WLAN.",
                "image": "images/InfoPuntoAcceso.png"
            }
        ]
    },
    {
        "title": "Crear una WLAN en el controlador",
        "content": [
            {
                "type": "steps",
                "title": "Del perfil al primer cliente",
                "steps": [
                    {
                        "n": 1,
                        "title": "Perfil",
                        "desc": "Crea el perfil y escribe el SSID que verá el usuario.",
                        "image": "images/NuevaWLAN.png"
                    },
                    {
                        "n": 2,
                        "title": "Estado",
                        "desc": "Localiza la opción de habilitación. Actívala tras definir la seguridad.",
                        "image": "images/HabilitarWLAN.png"
                    },
                    {
                        "n": 3,
                        "title": "Interfaz",
                        "desc": "Asocia la WLAN con la interfaz de la VLAN prevista.",
                        "image": "images/SeleccionarInterfaz.png"
                    },
                    {
                        "n": 4,
                        "title": "Seguridad",
                        "desc": "Configura WPA2 con AES y el método de autenticación elegido.",
                        "image": "images/VerificarAES.png"
                    },
                    {
                        "n": 5,
                        "title": "Comprobación",
                        "desc": "Aplica los cambios y verifica que la WLAN esté habilitada.",
                        "image": "images/VerificarWLAN.png"
                    },
                    {
                        "n": 6,
                        "title": "Asociación",
                        "desc": "Conecta un equipo de prueba y búscalo en la lista de clientes.",
                        "image": "images/MonitorearWLAN.png"
                    },
                    {
                        "n": 7,
                        "title": "Dirección IP",
                        "desc": "Abre sus detalles y comprueba la subred asignada.",
                        "image": "images/Detalles.png"
                    }
                ]
            }
        ]
    },
    {
        "title": "Autenticación con WPA2",
        "content": [
            {
                "type": "comparison",
                "title": "Cómo se acredita el acceso",
                "left": {
                    "title": "WPA2 personal",
                    "desc": "Los equipos comparten una clave. Sustituirla obliga a actualizar los dispositivos autorizados."
                },
                "right": {
                    "title": "WPA2 empresarial",
                    "desc": "Cada usuario o equipo se identifica mediante 802.1X. Es posible revocar una cuenta de forma individual."
                }
            },
            {
                "type": "card",
                "title": "Servidor RADIUS",
                "text": "El servidor evalúa las credenciales y devuelve una decisión de acceso.",
                "details": "El secreto que comparten el controlador y el servidor protege su comunicación. Es distinto de la contraseña que introduce el usuario.",
                "image": "images/RADIUS.png",
                "fullWidth": true
            }
        ]
    },
    {
        "title": "VLAN y asignación de direcciones",
        "content": [
            {
                "type": "card",
                "title": "Interfaz de la WLAN",
                "text": "La WLAN de alumnos puede asociarse a la VLAN 5 para separar su tráfico del de administración.",
                "details": "En la topología de la práctica, comprueba que el enlace troncal hacia el switch admita la VLAN 5 y que la interfaz corresponda a su subred.",
                "image": "images/InfoPuntoAcceso.png"
            },
            {
                "type": "card",
                "title": "Ámbito DHCP",
                "text": "El ámbito define qué direcciones puede prestar el servidor a los clientes de una subred.",
                "details": "Si el servidor está en otra red, puede hacer falta un agente de retransmisión DHCP. Comprueba también que queden direcciones libres.",
                "image": "images/NombrarAlcance.png"
            }
        ]
    },
    {
        "title": "Supervisión de la WLAN",
        "content": [
            {
                "type": "card",
                "title": "Supervisión con SNMP",
                "text": "SNMP permite consultar contadores y recibir avisos sobre el estado de los equipos.",
                "details": "La práctica muestra una comunidad SNMP. En equipos compatibles, SNMPv3 permite usar autenticación y cifrado para proteger la gestión.",
                "image": "images/SNMPComunity.png"
            },
            {
                "type": "card",
                "title": "Estado de los clientes",
                "text": "La lista de clientes indica a qué AP está asociado cada dispositivo.",
                "details": "Relaciona las desconexiones con la intensidad de señal y los reintentos. Una medición aislada no basta para localizar una interferencia.",
                "image": "images/NetworkSummary.png"
            }
        ]
    },
    {
        "title": "Cómo aislar una falla",
        "content": [
            {
                "type": "steps",
                "title": "Registro de una incidencia",
                "steps": [
                    {
                        "n": 1,
                        "title": "Alcance",
                        "desc": "Identifica a quién afecta la falla y desde cuándo ocurre.",
                        "image": "images/step1_identify.png"
                    },
                    {
                        "n": 2,
                        "title": "Hipótesis",
                        "desc": "Elige una causa que explique los síntomas.",
                        "image": "images/step2_theory.png"
                    },
                    {
                        "n": 3,
                        "title": "Prueba",
                        "desc": "Cambia una sola condición y observa el resultado.",
                        "image": "images/step3_validate.png"
                    },
                    {
                        "n": 4,
                        "title": "Corrección",
                        "desc": "Aplica el ajuste y conserva la configuración anterior.",
                        "image": "images/step4_plan.png"
                    },
                    {
                        "n": 5,
                        "title": "Verificación",
                        "desc": "Repite la tarea que fallaba desde el equipo afectado.",
                        "image": "images/step5_verify.png"
                    },
                    {
                        "n": 6,
                        "title": "Registro",
                        "desc": "Anota la causa y la evidencia de que el servicio se recuperó.",
                        "image": "images/step6_document.png"
                    }
                ]
            }
        ]
    },
    {
        "title": "Un cliente sin dirección válida",
        "content": [
            {
                "type": "card",
                "title": "El equipo muestra 169.254.8.12",
                "text": "Una dirección local de enlace puede indicar que el cliente no recibió respuesta de DHCP.",
                "details": "Comprueba que el equipo se haya autenticado. Después revisa si otro cliente de la misma VLAN obtiene una concesión. Si ambos fallan, verifica el rango disponible y el camino al servidor.",
                "image": "images/ClienteDesconectado.png"
            }
        ]
    },
    {
        "title": "Una conexión lenta",
        "content": [
            {
                "type": "card",
                "title": "Rendimiento local",
                "text": "Compara una transferencia dentro de la LAN con una descarga desde internet.",
                "details": "Si el tráfico local mantiene su velocidad, revisa el enlace de salida antes de cambiar el canal de radio.",
                "image": "images/RedLenta.png"
            },
            {
                "type": "card",
                "title": "Firmware",
                "text": "Consulta las notas de la versión para saber si una actualización corrige el fallo observado.",
                "details": "Confirma el modelo exacto y guarda la configuración antes de actualizar. Programa la intervención cuando una interrupción afecte a menos usuarios.",
                "image": "images/Firmware1.png"
            },
            {
                "type": "card",
                "title": "Cobertura",
                "text": "Mide la señal en los lugares donde se utiliza la red.",
                "details": "Si el rendimiento mejora al acercarte al AP, revisa los obstáculos y la ocupación del canal. Aumentar la potencia puede generar más interferencia en otras aulas.",
                "image": "images/Firmware2.png"
            }
        ]
    },
    {
        "title": "Práctica en Packet Tracer",
        "content": [
            {
                "type": "steps",
                "title": "Acceso empresarial a CompanyName",
                "steps": [
                    {
                        "n": 1,
                        "title": "RADIUS",
                        "desc": "Registra el WLC como cliente del servidor y define el secreto compartido.",
                        "image": "images/RADIUS2.png"
                    },
                    {
                        "n": 2,
                        "title": "Controlador",
                        "desc": "Añade la IP del servidor RADIUS y el mismo secreto en el WLC.",
                        "image": "images/ConfigurarServidor.png"
                    },
                    {
                        "n": 3,
                        "title": "WLAN",
                        "desc": "Asocia CompanyName con la VLAN 5 y habilita WPA2 empresarial con 802.1X.",
                        "image": "images/NuevaWLAN.png"
                    },
                    {
                        "n": 4,
                        "title": "PC-A",
                        "desc": "Selecciona CompanyName e inicia sesión con la cuenta de Bob.",
                        "image": "images/TopologiaVLAN5.png"
                    }
                ]
            }
        ]
    },
    {
        "title": "Comprobación de la configuración",
        "content": [
            {
                "type": "card",
                "title": "Del controlador al aula",
                "text": "Una WLAN habilitada debe estar disponible en los puntos de acceso que dan servicio a esa zona.",
                "details": "Revisa la asignación del perfil al AP. Comprueba desde el aula que el equipo detecte el SSID y pueda completar la conexión.",
                "image": "images/SesionWLC.png"
            }
        ]
    },
    {
        "title": "Cómo interpretar los resultados",
        "content": [
            {
                "type": "card",
                "title": "El equipo se conecta, pero no abre una página",
                "text": "Una dirección IP válida permite avanzar a la siguiente prueba. Comprueba si el cliente alcanza la puerta de enlace.",
                "details": "Si un servicio responde por dirección IP y falla por nombre, revisa el servidor DNS configurado. Usa el mismo destino en ambas pruebas.",
                "image": "images/Topologia.png"
            }
        ]
    },
    {
        "title": "Pregunta de cierre",
        "isCover": true,
        "content": [
            {
                "type": "card",
                "title": "¿Dónde empezarías la revisión?",
                "text": "Un estudiante se conecta en la biblioteca, pero pierde el acceso al llegar al aula. ¿Qué compararías primero?",
                "details": "Comprueba si el equipo cambió de AP y si conserva una dirección válida para la red del aula. Esos datos permiten decidir si conviene revisar la cobertura o la configuración de la VLAN.",
                "image": "images/Final.png",
                "fullWidth": true
            }
        ]
    }
];

let currentSlide = 0;
let previousFocus;

window.openModal = (slideIndex, contentIndex) => {
    const item = slidesData[slideIndex].content[contentIndex];
    const modalOverlay = document.getElementById('modalOverlay');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <h2>${item.title}</h2>
        <div class="modal-text">${item.text}</div>
        <div class="modal-details">${item.details}</div>
        ${item.image ? `<img src="${item.image}" alt="${item.title}">` : ''}
    `;

    modalBody.scrollTop = 0;
    previousFocus = document.activeElement;
    modalOverlay.classList.add('active');
    document.getElementById('app').inert = true;
    modalOverlay.querySelector('.modal-close').focus();
    document.body.style.overflow = 'hidden'; // Prevent scroll
};

window.closeModal = () => {
    const modalOverlay = document.getElementById('modalOverlay');
    const modalContent = document.querySelector('.modal-content');
    if (!modalOverlay.classList.contains('active')) return;
    modalOverlay.classList.remove('active');
    document.getElementById('app').inert = false;
    previousFocus?.focus();
    modalContent.classList.remove('fullscreen'); // Reset maximize state
    document.body.style.overflow = ''; // Restore scroll
};

window.openModalWithData = (title, text, image) => {
    const modalOverlay = document.getElementById('modalOverlay');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <h2>${title}</h2>
        <div class="modal-text">${text}</div>
        ${image ? `<img src="${image}" alt="${title}">` : ''}
    `;

    modalBody.scrollTop = 0;
    previousFocus = document.activeElement;
    modalOverlay.classList.add('active');
    document.getElementById('app').inert = true;
    modalOverlay.querySelector('.modal-close').focus();
    document.body.style.overflow = 'hidden';
};

window.toggleMaximize = () => {
    const modalContent = document.querySelector('.modal-content');
    modalContent.classList.toggle('fullscreen');
};

function init() {
    // Load saved slide from localStorage
    const savedSlide = localStorage.getItem('currentSlide');
    if (savedSlide !== null) {
        currentSlide = parseInt(savedSlide, 10);
        if (isNaN(currentSlide) || currentSlide < 0 || currentSlide >= slidesData.length) {
            currentSlide = 0;
        }
    }

    renderSlide();
    updateControls();

    document.getElementById('nextBtn').onclick = nextSlide;
    document.getElementById('prevBtn').onclick = prevSlide;

    const slideInput = document.getElementById('slideInput');
    if (slideInput) {
        slideInput.onchange = (e) => {
            let val = parseInt(e.target.value, 10) - 1;
            if (!isNaN(val) && val >= 0 && val < slidesData.length) {
                currentSlide = val;
                renderSlide();
                updateControls();
            } else {
                e.target.value = currentSlide + 1;
            }
        };
        // Also jump on Enter key
        slideInput.onkeydown = (e) => {
            if (e.key === 'Enter') slideInput.blur();
        };
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
        if (document.getElementById('modalOverlay').classList.contains('active') || e.target === slideInput) return;
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
    });
}

function renderSlide() {
    const container = document.getElementById('slideContainer');
    const data = slidesData[currentSlide];

    const slide = document.createElement('div');
    slide.className = `slide active slide-index-${currentSlide}`;

    let html = data.isCover ? '' : `<h2 class="slide-title">${data.title}</h2>`;

    const hasSpecialItems = data.content.some(item => item.type !== 'card');
    const sparseClass = (data.content.length <= 2 && !data.isCover && !hasSpecialItems) ? 'sparse-grid' : '';
    const layout12Class = (data.content.length === 3 && !data.isCover && !hasSpecialItems) ? 'layout-1-2' : '';
    html += `<div class="content-grid ${sparseClass} ${layout12Class} ${data.isCover ? 'cover-grid' : ''}">`;

    data.content.forEach((item, index) => {
        const isFixed = data.isCover || item.type !== 'card';
        const expandedClass = isFixed ? 'expanded' : '';
        const fixedClass = isFixed ? 'expanded-fixed' : '';

        if (item.type === 'card') {
            const clickHandler = data.isCover ? '' : `onclick="openModal(${currentSlide}, ${index})"`;
            html += `
                <div class="card ${expandedClass} ${fixedClass} ${item.fullWidth ? 'full-width' : ''}" ${clickHandler}>
                    <h3>${item.title}</h3>
                    <p>${item.text}</p>
                    <div class="details">
                        <p>${item.details}</p>
                        ${item.image ? `<img src="${item.image}" alt="${item.title}">` : ''}
                    </div>
                </div>
            `;
        } else if (item.type === 'steps') {
            const stepCount = item.steps.length;
            html += `
                <div class="card expanded">
                    <h3>${item.title}</h3>
                    <div class="steps-container steps-count-${stepCount}">
                        ${item.steps.map(s => {
                const hasImage = s.image ? s.image : '';
                return `
                                <div class="step-card" onclick="openModalWithData('${s.title}', '${s.desc.replace(/'/g, "\\'")}', '${hasImage}')" style="cursor: pointer">
                                    <div class="step-number">${s.n}</div>
                                    <strong>${s.title}</strong>
                                    <p>${s.desc}</p>
                                </div>
                            `;
            }).join('')}
                    </div>
                </div>
            `;
        } else if (item.type === 'comparison') {
            html += `
                <div class="card expanded">
                    <h3>${item.title}</h3>
                    <div class="comparison-container">
                        <div class="comparison-box">
                            <strong>${item.left.title}</strong>
                            <p>${item.left.desc}</p>
                        </div>
                        <div class="comparison-box alt">
                            <strong>${item.right.title}</strong>
                            <p>${item.right.desc}</p>
                        </div>
                    </div>
                </div>
            `;
        }
    });

    html += `</div>`;
    slide.innerHTML = html;

    container.innerHTML = '';
    container.appendChild(slide);
    for (const item of slide.querySelectorAll('[onclick]')) {
        item.setAttribute('role', 'button');
        item.tabIndex = 0;
        item.onkeydown = event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                item.click();
            }
        };
    }

    // Update interactive indicator
    const slideInput = document.getElementById('slideInput');
    const slideTotal = document.getElementById('slideTotal');
    if (slideInput) slideInput.value = currentSlide + 1;
    if (slideTotal) slideTotal.innerText = `/ ${slidesData.length}`;

    const progress = ((currentSlide + 1) / slidesData.length) * 100;
    const progressBar = document.getElementById('progressBar');
    if (progressBar) progressBar.style.width = `${progress}%`;

    // Persistence
    localStorage.setItem('currentSlide', currentSlide);

    // Ensure we start at the top of the new slide
    container.scrollTop = 0;
}

function nextSlide() {
    if (currentSlide < slidesData.length - 1) {
        currentSlide++;
        renderSlide();
        updateControls();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        renderSlide();
        updateControls();
    }
}

function updateControls() {
    document.getElementById('prevBtn').disabled = currentSlide === 0;
    document.getElementById('nextBtn').disabled = currentSlide === slidesData.length - 1;
}

document.addEventListener('DOMContentLoaded', init);
