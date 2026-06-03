/*
- Qué hace el archivo: Lógica interactiva premium para la landing page de Avaspace.
- Fecha de última modificación: 26 de Mayo de 2026
- Nombre del autor: Antigravity
*/

document.addEventListener('DOMContentLoaded', () => {

    /* -------------------------------------------------------------
       1. MENÚ MÓVIL (HAMBURGUESA)
       ------------------------------------------------------------- */
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('remove');
                menuToggle.classList.remove('active');
                mainNav.classList.remove('active');
            });
        });
    }

    /* -------------------------------------------------------------
       2. SCROLL REVEAL (INTERSECTION OBSERVER)
       ------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('revealed'));
    }

    /* -------------------------------------------------------------
       3. EFECTO INTERACTIVO 3D TILT (HERO PORTADA)
       ------------------------------------------------------------- */
    const heroMockup = document.getElementById('heroMockup');
    const heroSection = document.getElementById('hero');

    if (heroMockup && heroSection && window.innerWidth > 768) {
        heroSection.addEventListener('mousemove', (e) => {
            const rect = heroMockup.getBoundingClientRect();
            
            const cardX = rect.left + rect.width / 2;
            const cardY = rect.top + rect.height / 2;
            
            const mouseX = e.clientX - cardX;
            const mouseY = e.clientY - cardY;
            
            const rotateX = -(mouseY / (window.innerHeight / 2)) * 12; 
            const rotateY = (mouseX / (window.innerWidth / 2)) * 12;
            
            heroMockup.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        heroSection.addEventListener('mouseleave', () => {
            heroMockup.style.transform = 'rotateX(8deg) translateY(0px)';
        });
    }

    /* -------------------------------------------------------------
       4. ANIMACIÓN DE TIPEADO DE CÓDIGO (VS CODE MOCKUP - ECOSISTEMA)
       ------------------------------------------------------------- */
    const vscodeCode = document.getElementById('vscodeCode');
    
    const codeLines = [
        '<span class="c-comment">// Inicializando Agente Admin JR</span>',
        '<span class="c-keyword">const</span> agent = <span class="c-keyword">new</span> <span class="c-func">Agent</span>({',
        '  name: <span class="c-str">"Admin JR"</span>,',
        '  platform: <span class="c-str">"WhatsApp"</span>,',
        '  model: <span class="c-str">"Gemini 3 Pro"</span>',
        '});',
        '',
        'agent.<span class="c-func">on</span>(<span class="c-str">"message"</span>, <span class="c-keyword">async</span> (msg) => {',
        '  <span class="c-keyword">const</span> tx = <span class="c-keyword">await</span> agent.<span class="c-func">parse</span>(msg.body);',
        '  console.<span class="c-func">log</span>(<span class="c-str">`[DB] Guardado: ${tx.amount} (${tx.category})`</span>);',
        '});',
        '',
        '<span class="c-comment">// Ejecutando demonio de sincronización...</span>',
        '<span class="c-green">[Live] Admin JR está en línea y escuchando peticiones.</span>'
    ];

    let currentLine = 0;
    
    function typeCode() {
        if (!vscodeCode) return;
        
        if (currentLine === 0) {
            vscodeCode.innerHTML = '';
        }

        if (currentLine < codeLines.length) {
            const line = document.createElement('div');
            line.className = 'vscode-line';
            line.innerHTML = codeLines[currentLine];
            vscodeCode.appendChild(line);
            
            // Auto Scroll
            vscodeCode.scrollTop = vscodeCode.scrollHeight;
            
            currentLine++;
            setTimeout(typeCode, 800); // Escribir línea cada 800ms
        } else {
            // Esperar 8 segundos en el estado final y reiniciar bucle
            setTimeout(() => {
                currentLine = 0;
                typeCode();
            }, 8000);
        }
    }

    // Iniciar simulación de editor de código
    if (vscodeCode) {
        typeCode();
    }

    /* -------------------------------------------------------------
       5. DIAGRAMA INTERACTIVO DEL ECOSISTEMA (SVG)
       ------------------------------------------------------------- */
    const interactiveNodes = document.querySelectorAll('.interactive-node');
    const infoCardTitle = document.getElementById('infoCardTitle');
    const infoCardDesc = document.getElementById('infoCardDesc');
    const connections = document.querySelectorAll('.conn-line');

    const nodeData = {
        'node-avaspace': {
            title: 'AVASPACE (Holding)',
            desc: 'Ecosistema tecnológico global que actúa como marca paraguas y distribuidor de productos digitales de alta conversión para dueños de negocios reales.'
        },
        'node-agentes': {
            title: 'Agentes.io (Suite de Agentes)',
            desc: 'Nuestra suite insignia de inteligencia artificial integrada directamente en WhatsApp. Automatiza contabilidad, finanzas y atención al cliente en un canal familiar.'
        },
        'node-spacecard': {
            title: 'SpaceCard (Presencia Física + NFC)',
            desc: 'Plataforma para crear portafolios digitales interactivos en segundos, conectada a tarjetas de presentación físicas con tecnología NFC (próximamente).'
        },
        'node-saas': {
            title: 'Futuros SaaS (Pipeline)',
            desc: 'Desarrollos internos en fase de planificación diseñados para resolver fricciones administrativas y logísticas comunes en las PyMEs de Latinoamérica.'
        },
        'node-jmtech': {
            title: 'JMTECH (Fábrica de Código)',
            desc: 'El núcleo de innovación técnica de Avaspace. Aquí nacen las herramientas tras identificar dolores reales en el mercado, construyendo soluciones robustas a medida.'
        }
    };

    if (interactiveNodes.length > 0 && infoCardTitle && infoCardDesc) {
        interactiveNodes.forEach(node => {
            node.addEventListener('click', () => {
                const id = node.id;
                const data = nodeData[id];

                if (data) {
                    infoCardTitle.textContent = data.title;
                    infoCardDesc.textContent = data.desc;

                    interactiveNodes.forEach(n => n.classList.remove('active-focus'));
                    node.classList.add('active-focus');

                    connections.forEach(line => line.classList.remove('flow-active'));

                    if (id === 'node-agentes') {
                        document.querySelector('.active-line')?.classList.add('flow-active');
                    } else if (id === 'node-spacecard') {
                        document.querySelector('.soon-line')?.classList.add('flow-active');
                    } else if (id === 'node-saas') {
                        document.querySelector('.pipeline-line')?.classList.add('flow-active');
                    } else if (id === 'node-jmtech') {
                        document.querySelector('.dev-line')?.classList.add('flow-active');
                    }
                }
            });
        });
    }

    /* -------------------------------------------------------------
       6. SIMULADOR DE CHAT DE WHATSAPP (SPOTLIGHT) & DASHBOARD
       ------------------------------------------------------------- */
    const chatBody = document.getElementById('chatBody');
    const chatForm = document.getElementById('chatForm');
    const chatInput = document.getElementById('chatInput');
    const suggestionBtns = document.querySelectorAll('.suggestion-btn');
    const barIncome = document.getElementById('barIncome');
    const barExpense = document.getElementById('barExpense');
    const valIncome = document.getElementById('valIncome');
    const valExpense = document.getElementById('valExpense');

    let currentIncome = 0;
    let currentExpense = 0;

    function formatCurrency(amount) {
        return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(amount);
    }

    function updateDashboard(incomeAdd, expenseAdd) {
        currentIncome += incomeAdd;
        currentExpense += expenseAdd;

        valIncome.textContent = formatCurrency(currentIncome);
        valExpense.textContent = formatCurrency(currentExpense);

        const maxVal = Math.max(currentIncome, currentExpense, 1000);
        const incomeHeight = (currentIncome / maxVal) * 100;
        const expenseHeight = (currentExpense / maxVal) * 100;

        barIncome.style.height = `${Math.max(incomeHeight, 10)}%`;
        barExpense.style.height = `${Math.max(expenseHeight, 10)}%`;
    }

    function processUserMessage(text) {
        const cleanedText = text.toLowerCase().trim();
        let reply = "";
        let incomeAdd = 0;
        let expenseAdd = 0;

        // Intentar buscar patrones de ingresos / egresos numéricos
        // Caso 1: Tiene un signo + o - seguido de un número
        const matchSignNum = cleanedText.match(/([+-])\s*\$?(\d+(?:\.\d+)?)/);
        
        if (matchSignNum) {
            const sign = matchSignNum[1];
            const amount = parseFloat(matchSignNum[2]);
            const concept = cleanedText.replace(matchSignNum[0], "").replace(/\$?/, "").trim();
            const category = concept ? concept : "Movimiento";

            if (sign === '+') {
                incomeAdd = amount;
                reply = `✅ ¡Entendido! Registré un ingreso de ${formatCurrency(amount)} en la categoría '${category}'.`;
            } else {
                expenseAdd = amount;
                reply = `✅ Registrado: Gasto de ${formatCurrency(amount)} en la categoría '${category}'.`;
            }
        } 
        // Caso 2: Palabras clave de ingresos
        else if (cleanedText.match(/(ingreso|ingresar|recibi|recibí|gane|gané|venta|vendi|vendí)\s*\$?(\d+(?:\.\d+)?)/)) {
            const match = cleanedText.match(/(ingreso|ingresar|recibi|recibí|gane|gané|venta|vendi|vendí)\s*\$?(\d+(?:\.\d+)?)/);
            const amount = parseFloat(match[2]);
            incomeAdd = amount;
            reply = `✅ ¡Entendido! Registré un ingreso de ${formatCurrency(amount)} por concepto de venta/ingreso.`;
        }
        // Caso 3: Palabras clave de egresos
        else if (cleanedText.match(/(gasto|gasté|gaste|pague|pagué|compra|compre|compré|pago)\s*\$?(\d+(?:\.\d+)?)/)) {
            const match = cleanedText.match(/(gasto|gasté|gaste|pague|pagué|compra|compre|compré|pago)\s*\$?(\d+(?:\.\d+)?)/);
            const amount = parseFloat(match[2]);
            expenseAdd = amount;
            reply = `✅ Registrado: Gasto de ${formatCurrency(amount)} en tus cuentas.`;
        }
        // Caso 4: Consulta de balance
        else if (cleanedText.includes('balance') || cleanedText.includes('resumen') || cleanedText.includes('total') || cleanedText.includes('estado')) {
            const neto = currentIncome - currentExpense;
            reply = `📊 Balance actual de tus cuentas:\n💵 Ingresos: ${formatCurrency(currentIncome)}\n💸 Gastos: ${formatCurrency(currentExpense)}\n📈 Neto: ${formatCurrency(neto)}`;
        }
        // Caso 5: Mensajes de saludo o ayuda
        else {
            reply = `👋 ¡Hola! Soy Admin JR, tu asistente financiero. Escribe tus movimientos para registrarlos automáticamente. Ej:\n• "+$500 venta de pastel"\n• "-$120 cena con cliente"\n• "balance del mes"`;
        }

        return { reply, incomeAdd, expenseAdd };
    }

    function sendBotReply(reply, incomeAdd, expenseAdd) {
        // Indicador de tipeo
        const typingMsg = document.createElement('div');
        typingMsg.className = 'msg msg-typing';
        typingMsg.id = 'typingIndicator';
        typingMsg.textContent = 'Escribiendo...';
        chatBody.appendChild(typingMsg);
        chatBody.scrollTop = chatBody.scrollHeight;

        setTimeout(() => {
            const typingIndicator = document.getElementById('typingIndicator');
            if (typingIndicator) {
                typingIndicator.remove();
            }

            const aiMsg = document.createElement('div');
            aiMsg.className = 'msg msg-received';
            aiMsg.innerHTML = reply.replace(/\n/g, '<br>');
            chatBody.appendChild(aiMsg);
            chatBody.scrollTop = chatBody.scrollHeight;

            if (incomeAdd > 0 || expenseAdd > 0) {
                updateDashboard(incomeAdd, expenseAdd);
            }
        }, 1200);
    }

    if (chatForm && chatInput && chatBody) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const messageText = chatInput.value.trim();
            if (!messageText) return;

            // Enviar mensaje del usuario
            const userMsg = document.createElement('div');
            userMsg.className = 'msg msg-sent';
            userMsg.textContent = messageText;
            chatBody.appendChild(userMsg);
            chatBody.scrollTop = chatBody.scrollHeight;

            chatInput.value = '';

            // Procesar y enviar respuesta
            const { reply, incomeAdd, expenseAdd } = processUserMessage(messageText);
            sendBotReply(reply, incomeAdd, expenseAdd);
        });

        // Manejar clics en los botones de sugerencia
        suggestionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const text = btn.getAttribute('data-text');
                if (text) {
                    chatInput.value = text;
                    chatForm.dispatchEvent(new Event('submit'));
                }
            });
        });
    }

    /* -------------------------------------------------------------
       7. ALTERNADOR DEL VIAJE DEL CLIENTE (JOURNEY)
       ------------------------------------------------------------- */
    const journeyTabs = document.querySelectorAll('.journey-tab');
    const journeyContentBox = document.getElementById('journeyContentBox');

    const journeyStages = [
        {
            title: 'Fase 1: Presencia Digital',
            desc: 'Para negocios que inician y necesitan visibilidad. Construimos tu identidad digital y herramientas de contacto rápido. Te das a conocer al mundo de forma impecable y moderna.',
            tools: 'SpaceCard App, Tarjetas NFC & Landings Web de alta conversión.',
            icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                    <polyline points="2 17 12 22 22 17"></polyline>
                    <polyline points="2 12 12 17 22 12"></polyline>
                   </svg>`,
            label: 'Tu negocio es visible'
        },
        {
            title: 'Fase 2: Operación y Automatización',
            desc: 'Cuando tu negocio ya factura y el desorden administrativo comienza a quitarte tiempo. Integramos asistentes automatizados en tus canales diarios como WhatsApp para llevar finanzas, agendar y dar soporte sin contratar personal extra.',
            tools: 'Agentes.io, Admin JR WhatsApp Asistente & Automatizaciones.',
            icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="9" y1="3" x2="9" y2="21"></line>
                    <line x1="15" y1="3" x2="15" y2="21"></line>
                    <line x1="3" y1="9" x2="21" y2="9"></line>
                    <line x1="3" y1="15" x2="21" y2="15"></line>
                   </svg>`,
            label: 'Tu negocio opera en piloto automático'
        },
        {
            title: 'Fase 3: Escalamiento Tecnológico',
            desc: 'Para empresas consolidadas que requieren infraestructura de software propia. Diseñamos sistemas ERP, integraciones complejas de bases de datos y plataformas a la medida para multiplicar tu capacidad operativa.',
            tools: 'Desarrollos personalizados en JMTECH, Apps nativas & APIs.',
            icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                   </svg>`,
            label: 'Tu negocio escala sin límites'
        }
    ];

    if (journeyTabs.length > 0 && journeyContentBox) {
        journeyTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const stageIndex = parseInt(tab.getAttribute('data-stage'));
                const stage = journeyStages[stageIndex];

                if (stage) {
                    journeyTabs.forEach(t => t.classList.remove('active'));
                    tab.classList.add('active');

                    journeyContentBox.innerHTML = `
                        <div class="journey-content-slide active">
                            <div class="journey-info">
                                <h3 class="journey-content-title">${stage.title}</h3>
                                <p class="journey-content-desc">${stage.desc}</p>
                                <div class="journey-meta">
                                    <strong>Herramientas clave:</strong> ${stage.tools}
                                </div>
                            </div>
                            <div class="journey-visual text-center">
                                <div class="avatar-placeholder">
                                    ${stage.icon}
                                </div>
                                <span>${stage.label}</span>
                            </div>
                        </div>
                    `;
                }
            });
        });
    }

    /* -------------------------------------------------------------
       8. LÓGICA DE INTERRUPTOR DE PRECIOS (MENSUAL / ANUAL)
       ------------------------------------------------------------- */
    const billingSwitcher = document.getElementById('billingSwitcher');
    const billingMonthly = document.getElementById('billingMonthly');
    const billingAnnual = document.getElementById('billingAnnual');
    const pricePremium = document.getElementById('pricePremium');

    let isAnnual = false;

    if (billingSwitcher && pricePremium) {
        const toggleBilling = () => {
            isAnnual = !isAnnual;
            const parent = billingSwitcher.parentElement;
            
            if (isAnnual) {
                parent.classList.add('annual-active');
                document.getElementById('billing-monthly').classList.remove('active');
                document.getElementById('billing-annual').classList.add('active');
                // Precios Anuales (Basic = 0, Premium = $103 MXN/mes con el 20% de descuento)
                pricePremium.textContent = '103';
            } else {
                parent.classList.remove('annual-active');
                document.getElementById('billing-monthly').classList.add('active');
                document.getElementById('billing-annual').classList.remove('active');
                // Precios Mensuales (Basic = 0, Premium = $129 MXN/mes)
                pricePremium.textContent = '129';
            }
        };

        billingSwitcher.addEventListener('click', toggleBilling);
    }

    /* -------------------------------------------------------------
       9. MODAL DE LISTA DE ESPERA (PRODUCTOS)
       ------------------------------------------------------------- */
    const waitlistModal = document.getElementById('waitlistModal');
    const modalClose = document.getElementById('modalClose');
    const waitlistForm = document.getElementById('waitlistForm');
    const modalProductName = document.getElementById('modalProductName');
    const modalSuccessMsg = document.getElementById('modalSuccessMsg');
    const waitlistBtns = document.querySelectorAll('.btn-waitlist');

    if (waitlistModal && waitlistBtns.length > 0) {
        waitlistBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const prodName = btn.getAttribute('data-product');
                modalProductName.textContent = prodName;
                modalSuccessMsg.style.display = 'none';
                waitlistForm.style.display = 'flex';
                waitlistModal.classList.add('active');
            });
        });

        const closeModal = () => {
            waitlistModal.classList.remove('active');
        };

        modalClose?.addEventListener('click', closeModal);
        waitlistModal.addEventListener('click', (e) => {
            if (e.target === waitlistModal) closeModal();
        });

        waitlistForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            waitlistForm.style.display = 'none';
            modalSuccessMsg.style.display = 'block';

            setTimeout(() => {
                closeModal();
            }, 2000);
        });
    }

    /* -------------------------------------------------------------
       10. MODAL DE POSTULACIÓN A PARTNER (COMUNIDAD)
       ------------------------------------------------------------- */
    const partnerModal = document.getElementById('partnerModal');
    const partnerModalClose = document.getElementById('partnerModalClose');
    const partnerForm = document.getElementById('partnerForm');
    const partnerSuccessMsg = document.getElementById('partnerSuccessMsg');
    const partnerBtns = document.querySelectorAll('.btn-partner-modal');

    if (partnerModal && partnerBtns.length > 0) {
        partnerBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                partnerSuccessMsg.style.display = 'none';
                partnerForm.style.display = 'flex';
                partnerModal.classList.add('active');
            });
        });

        const closePartnerModal = () => {
            partnerModal.classList.remove('active');
        };

        partnerModalClose?.addEventListener('click', closePartnerModal);
        partnerModal.addEventListener('click', (e) => {
            if (e.target === partnerModal) closePartnerModal();
        });

        // Formulario de envío y postulaciones
        partnerForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            partnerForm.style.display = 'none';
            partnerSuccessMsg.style.display = 'block';

            setTimeout(() => {
                closePartnerModal();
            }, 2000);
        });
    }

    /* -------------------------------------------------------------
       11. RED INTERACTIVA DE PARTÍCULAS EN CANVAS (HERO BACKGROUND)
       ------------------------------------------------------------- */
    const canvas = document.getElementById('heroCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];
        const numberOfParticles = 60;

        // Ajustar tamaño del canvas
        function resizeCanvas() {
            const rect = canvas.parentElement.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Posición del mouse
        const mouse = {
            x: null,
            y: null,
            radius: 120 // Rango de conexión del mouse
        };

        canvas.parentElement.addEventListener('mousemove', (event) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = event.clientX - rect.left;
            mouse.y = event.clientY - rect.top;
        });

        canvas.parentElement.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        // Clase Partícula
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1; // Puntos pequeños elegantes
                this.speedX = (Math.random() - 0.5) * 0.4;
                this.speedY = (Math.random() - 0.5) * 0.4;
                this.color = Math.random() > 0.85 ? 'rgba(224, 48, 37, 0.45)' : 'rgba(255, 255, 255, 0.15)'; // 15% rojas, resto grises
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Rebotar en bordes
                if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
                if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;
            }

            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Inicializar partículas
        function init() {
            particlesArray = [];
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }
        init();

        // Conectar partículas cercanas y con el mouse
        function connect() {
            let opacityValue = 1;
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    const dx = particlesArray[a].x - particlesArray[b].x;
                    const dy = particlesArray[a].y - particlesArray[b].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 100) {
                        opacityValue = 1 - (distance / 100);
                        ctx.strokeStyle = `rgba(255, 255, 255, ${opacityValue * 0.05})`;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }

                // Conectar al mouse
                if (mouse.x !== null && mouse.y !== null) {
                    const dxMouse = particlesArray[a].x - mouse.x;
                    const dyMouse = particlesArray[a].y - mouse.y;
                    const distanceMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

                    if (distanceMouse < mouse.radius) {
                        opacityValue = 1 - (distanceMouse / mouse.radius);
                        // Usar rojo Avaspace para líneas del mouse para mayor interactividad visual
                        ctx.strokeStyle = `rgba(224, 48, 37, ${opacityValue * 0.15})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.stroke();
                    }
                }
            }
        }

        // Animación en bucle
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            connect();
            requestAnimationFrame(animate);
        }
        animate();
    }
});
