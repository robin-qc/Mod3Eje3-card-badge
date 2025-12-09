// Datos de Carreras con imágenes confiables
const careersData = [
    {
        id: 1,
        name: "Ingeniería de Sistemas",
        description: "Forma profesionales en desarrollo de software, redes y bases de datos. Prepara para la transformación digital con enfoque en innovación tecnológica.",
        duration: "5 años",
        modality: "Presencial",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop&auto=format",
        badge: "popular",
        category: "ingenieria",
        demand: 95,
        credits: 180,
        campus: ["Central", "Norte"]
    },
    {
        id: 2,
        name: "Medicina",
        description: "Carrera de excelencia en ciencias médicas con formación práctica en hospitales. Enfoque en atención primaria y especialidades médicas.",
        duration: "7 años",
        modality: "Presencial",
        image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&h=300&fit=crop&auto=format",
        badge: "exclusive",
        category: "salud",
        demand: 98,
        credits: 280,
        campus: ["Central"]
    },
    {
        id: 3,
        name: "Administración de Empresas",
        description: "Forma líderes empresariales con visión estratégica. Enfoque en gestión, marketing, finanzas y emprendimiento para el desarrollo económico.",
        duration: "4 años",
        modality: "Presencial/Virtual",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop&auto=format",
        badge: "popular",
        category: "administracion",
        demand: 90,
        credits: 160,
        campus: ["Central", "Norte", "Virtual"]
    },
    {
        id: 4,
        name: "Ingeniería Civil",
        description: "Formación en diseño, construcción y mantenimiento de obras de infraestructura. Enfoque en sostenibilidad y tecnología aplicada.",
        duration: "5 años",
        modality: "Presencial",
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop&auto=format",
        badge: "popular",
        category: "ingenieria",
        demand: 92,
        credits: 190,
        campus: ["Central"]
    },
    {
        id: 5,
        name: "Derecho",
        description: "Forma profesionales del derecho con ética y compromiso social. Enfoque en litigación, consultoría y derecho corporativo.",
        duration: "5 años",
        modality: "Presencial",
        image: "https://images.unsplash.com/photo-1589391886085-8b6b0ac72a1ad?w=400&h=300&fit=crop&auto=format",
        badge: "new",
        category: "humanidades",
        demand: 88,
        credits: 200,
        campus: ["Central", "Norte"]
    },
    {
        id: 6,
        name: "Enfermería",
        description: "Formación en cuidados integrales de salud. Enfoque en atención humanizada, investigación y gestión de servicios de enfermería.",
        duration: "4 años",
        modality: "Presencial",
        image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&h=300&fit=crop&auto=format",
        badge: "new",
        category: "salud",
        demand: 96,
        credits: 170,
        campus: ["Central"]
    },
    {
        id: 7,
        name: "Ingeniería Industrial",
        description: "Optimización de procesos productivos y gestión de operaciones. Enfoque en calidad, productividad y sistemas de gestión.",
        duration: "5 años",
        modality: "Presencial",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop&auto=format",
        badge: "popular",
        category: "ingenieria",
        demand: 91,
        credits: 185,
        campus: ["Central", "Norte"]
    },
    {
        id: 8,
        name: "Psicología",
        description: "Formación en comprensión del comportamiento humano. Enfoque en psicología clínica, organizacional y educativa.",
        duration: "5 años",
        modality: "Presencial",
        image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop&auto=format",
        badge: "popular",
        category: "humanidades",
        demand: 89,
        credits: 195,
        campus: ["Central"]
    },
    {
        id: 9,
        name: "Contaduría Pública",
        description: "Formación en gestión financiera y auditoría. Enfoque en normativas internacionales, impuestos y control de gestión.",
        duration: "4 años",
        modality: "Presencial/Virtual",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop&auto=format",
        badge: "popular",
        category: "administracion",
        demand: 93,
        credits: 165,
        campus: ["Central", "Virtual"]
    },
    {
        id: 10,
        name: "Marketing Digital",
        description: "Estrategias digitales para el mercado actual. Enfoque en analytics, redes sociales, e-commerce y transformación digital.",
        duration: "4 años",
        modality: "Virtual",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&auto=format",
        badge: "new",
        category: "tecnologia",
        demand: 97,
        credits: 155,
        campus: ["Virtual"]
    }
];

// Datos del calendario
const calendarData = {
    currentDate: new Date(),
    events: [
        { day: 18, month: 2, year: 2024, title: "Inicio de Clases", description: "Semestre 2024-1", time: "8:00 AM" },
        { day: 25, month: 2, year: 2024, title: "Reunión de Bienvenida", description: "Estudiantes nuevos", time: "10:00 AM" },
        { day: 30, month: 2, year: 2024, title: "Fecha Límite de Pago", description: "Primer desembolso", time: "Todo el día" },
        { day: 5, month: 3, year: 2024, title: "Feria de Empleo", description: "Oportunidades laborales", time: "9:00 AM - 5:00 PM" },
        { day: 15, month: 3, year: 2024, title: "Exámenes Parciales", description: "Primera evaluación", time: "Todo el día" },
        { day: 22, month: 3, year: 2024, title: "Día del Estudiante", description: "Celebración universitaria", time: "Todo el día" }
    ]
};

// Estado de la aplicación
const state = {
    careers: careersData,
    filteredCareers: careersData,
    currentFilter: 'all',
    currentSort: 'popular',
    visibleCount: 6,
    darkMode: false // Añadido: estado del modo oscuro
};

// Elementos del DOM
const elements = {
    careersGrid: document.getElementById('careersGrid'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    sortSelect: document.getElementById('sortSelect'),
    loadMoreBtn: document.getElementById('loadMoreBtn'),
    careerModal: document.querySelector('.modal'),
    modalBody: document.getElementById('modalBody'),
    modalClose: document.querySelector('.modal-close'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toastMessage'),
    scrollTopBtn: document.getElementById('scrollTopBtn'),
    contactForm: document.getElementById('contactForm'),
    navLinks: document.querySelectorAll('.nav-link'),
    // Elementos del calendario
    currentMonth: document.getElementById('currentMonth'),
    calendarDays: document.getElementById('calendarDays'),
    prevMonthBtn: document.querySelector('.prev-month'),
    nextMonthBtn: document.querySelector('.next-month'),
    // Nuevo: botón modo oscuro
    themeToggleBtn: document.getElementById('themeToggle'),
    body: document.body
};

// Inicializar
document.addEventListener('DOMContentLoaded', init);

function init() {
    // Cargar preferencia de tema
    loadThemePreference();
    
    // Inicializar componentes
    preloadImages();
    renderCareers();
    setupEventListeners();
    animateCounters();
    initCalendar();
}

// ==============================
// FUNCIONES DE MODO OSCURO/CLARO
// ==============================

// Cargar preferencia de tema
function loadThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        state.darkMode = true;
        applyDarkMode();
    } else if (savedTheme === 'light') {
        state.darkMode = false;
        applyLightMode();
    } else {
        // Usar preferencia del sistema
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            state.darkMode = true;
            applyDarkMode();
        }
    }
}

// Aplicar modo oscuro
function applyDarkMode() {
    elements.body.classList.add('dark-mode');
    if (elements.themeToggleBtn) {
        elements.themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
        elements.themeToggleBtn.title = 'Cambiar a modo claro';
    }
    localStorage.setItem('theme', 'dark');
}

// Aplicar modo claro
function applyLightMode() {
    elements.body.classList.remove('dark-mode');
    if (elements.themeToggleBtn) {
        elements.themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
        elements.themeToggleBtn.title = 'Cambiar a modo oscuro';
    }
    localStorage.setItem('theme', 'light');
}

// Alternar tema
function toggleTheme() {
    state.darkMode = !state.darkMode;
    
    if (state.darkMode) {
        applyDarkMode();
        showToast('Modo oscuro activado');
    } else {
        applyLightMode();
        showToast('Modo claro activado');
    }
}

// ==============================
// FUNCIONES DE MANEJO DE IMÁGENES
// ==============================

// Función para manejar errores de imágenes
function handleImageError(imgElement) {
    // Imágenes de respaldo por categoría
    const fallbackImages = {
        'ingenieria': 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop&auto=format',
        'salud': 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&h=300&fit=crop&auto=format',
        'administracion': 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop&auto=format',
        'tecnologia': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&auto=format',
        'humanidades': 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop&auto=format',
        'default': 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop&auto=format'
    };
    
    // Obtener categoría del card padre
    const card = imgElement.closest('.career-card, .news-card');
    let category = 'default';
    
    if (card && card.classList.contains('career-card')) {
        category = card.dataset.category || 'default';
    }
    
    // Usar imagen de respaldo
    imgElement.src = fallbackImages[category] || fallbackImages.default;
    
    // Si la imagen de respaldo también falla, usar una imagen local o data URI
    imgElement.onerror = function() {
        this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjBGMEYwIi8+CjxwYXRoIGQ9Ik0xMDAgMTAwSDEyMFYxMjBIMTAwVjEwMFpNMTIwIDEyMEgxNDBWMTQwSDEyMFYxMjBaTTE0MCAxNDBIMTYwVjE2MEgxNDBWMTQwWk0xNjAgMTYwSDE4MFYxODBIMTYwVjE2MFpNMTgwIDE4MEgyMDBWMjAwSDE4MFYxODBaTTIwMCAyMDBIMjIwVjIyMEgyMDBWMjAwWk0yMjAgMjIwSDI0MFYyNDBIMjIwVjIyMFpNMjQwIDI0MEgyNjBWMjYwSDI0MFYyNDBaTTI2MCAyNjBIMjgwVjI4MEgyNjBWMjYwWk0yODAgMjgwSDMwMFYzMDBIMjgwVjI4MFoiIGZpbGw9IiNFNEU0RTQiLz4KPHBhdGggZD0iTTEwMCAxMDBIMTIwVjEyMEgxMDBWMTAwWk0xNDAgMTQwSDE2MFYxNjBIMTQwVjE0MFpNMTgwIDE4MEgyMDBWMjAwSDE4MFYxODBaTTIyMCAyMjBIMjQwVjI0MEgyMjBWMjIwWk0yNjAgMjYwSDI4MFYyODBIMjYwVjI2MFoiIGZpbGw9IiNENkQ2RDYiLz4KPC9zdmc+';
        this.onerror = null; // Prevenir loops infinitos
    };
}

// Función para precargar imágenes
function preloadImages() {
    const imageUrls = [
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&h=400&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&h=300&fit=crop&auto=format'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// ==============================
// FUNCIONES DE CARRERAS
// ==============================

// Renderizar carreras
function renderCareers() {
    if (state.filteredCareers.length === 0) {
        elements.careersGrid.innerHTML = `
            <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--gray-light); margin-bottom: 1rem;"></i>
                <h3 style="color: var(--dark); margin-bottom: 0.5rem;">No se encontraron carreras</h3>
                <p style="color: var(--gray);">Intenta con otra categoría</p>
            </div>
        `;
        return;
    }

    const visibleCareers = state.filteredCareers.slice(0, state.visibleCount);
    
    elements.careersGrid.innerHTML = visibleCareers.map(career => `
        <div class="career-card fade-in" data-id="${career.id}" data-category="${career.category}">
            <span class="career-badge badge-${career.badge}">${career.badge.toUpperCase()}</span>
            <div class="career-image">
                <img src="${career.image}" 
                     alt="${career.name}" 
                     loading="lazy"
                     onerror="handleImageError(this)">
            </div>
            <div class="career-content">
                <h3>${career.name}</h3>
                <p>${career.description}</p>
                
                <div class="career-meta">
                    <div class="career-meta-item">
                        <i class="fas fa-clock"></i>
                        <span>${career.duration}</span>
                    </div>
                    <div class="career-meta-item">
                        <i class="fas fa-graduation-cap"></i>
                        <span>${career.credits} créditos</span>
                    </div>
                </div>
                
                <div class="career-footer">
                    <div class="demand-indicator">
                        <div class="demand-label">Demanda: ${career.demand}%</div>
                        <div class="demand-bar">
                            <div class="demand-fill" style="width: ${career.demand}%"></div>
                        </div>
                    </div>
                    <button class="view-details-btn" data-id="${career.id}">
                        <i class="fas fa-info-circle"></i>
                        Detalles
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Mostrar/ocultar botón "Ver más"
    if (state.filteredCareers.length > state.visibleCount) {
        elements.loadMoreBtn.style.display = 'flex';
    } else {
        elements.loadMoreBtn.style.display = 'none';
    }
}

// Configurar event listeners
function setupEventListeners() {
    // Filtros de carreras
    elements.filterButtons.forEach(button => {
        button.addEventListener('click', () => handleFilter(button.dataset.filter));
    });

    // Ordenamiento
    elements.sortSelect.addEventListener('change', handleSort);

    // Ver más carreras
    elements.loadMoreBtn.addEventListener('click', loadMoreCareers);

    // Modal de carrera
    elements.modalClose.addEventListener('click', closeModal);

    // Formulario de contacto
    elements.contactForm.addEventListener('submit', handleContactSubmit);

    // Scroll
    window.addEventListener('scroll', handleScroll);
    elements.scrollTopBtn.addEventListener('click', scrollToTop);

    // Navegación
    elements.navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });

    // Cerrar modal con ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Delegación de eventos para botones de detalles
    elements.careersGrid.addEventListener('click', (e) => {
        if (e.target.closest('.view-details-btn')) {
            const careerId = parseInt(e.target.closest('.view-details-btn').dataset.id);
            showCareerDetails(careerId);
        }
    });

    // Botón de tema (modo oscuro/claro)
    if (elements.themeToggleBtn) {
        elements.themeToggleBtn.addEventListener('click', toggleTheme);
    }
}

// Manejar filtros
function handleFilter(filter) {
    // Actualizar botón activo
    elements.filterButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Actualizar estado
    state.currentFilter = filter;
    state.visibleCount = 6;

    // Aplicar filtro
    if (filter === 'all') {
        state.filteredCareers = state.careers;
    } else {
        state.filteredCareers = state.careers.filter(career => career.category === filter);
    }

    // Aplicar ordenamiento
    applySort();

    // Renderizar
    renderCareers();

    // Mostrar toast
    showToast(`Mostrando ${filter === 'all' ? 'todas las carreras' : 'carreras de ' + filter}`);
}

// Manejar ordenamiento
function handleSort() {
    state.currentSort = elements.sortSelect.value;
    state.visibleCount = 6;
    applySort();
    renderCareers();
}

// Aplicar ordenamiento
function applySort() {
    switch(state.currentSort) {
        case 'nombre':
            state.filteredCareers.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'duracion':
            state.filteredCareers.sort((a, b) => parseInt(a.duration) - parseInt(b.duration));
            break;
        case 'demanda':
            state.filteredCareers.sort((a, b) => b.demand - a.demand);
            break;
        default: // popular
            state.filteredCareers.sort((a, b) => b.demand - a.demand);
    }
}

// Cargar más carreras
function loadMoreCareers() {
    state.visibleCount += 3;
    renderCareers();
    
    // Scroll suave a nuevas carreras
    const newCards = document.querySelectorAll('.career-card');
    if (newCards.length > 0) {
        newCards[newCards.length - 1].scrollIntoView({ 
            behavior: 'smooth', 
            block: 'nearest' 
        });
    }
}

// Mostrar detalles de carrera
function showCareerDetails(careerId) {
    const career = state.careers.find(c => c.id === careerId);
    if (!career) return;

    elements.modalBody.innerHTML = `
        <div class="career-details">
            <div class="career-header">
                <h2>${career.name}</h2>
                <span class="badge badge-${career.badge}">${career.badge.toUpperCase()}</span>
            </div>
            
            <div class="career-info">
                <div class="info-item">
                    <i class="fas fa-clock"></i>
                    <span><strong>Duración:</strong> ${career.duration}</span>
                </div>
                <div class="info-item">
                    <i class="fas fa-graduation-cap"></i>
                    <span><strong>Créditos:</strong> ${career.credits}</span>
                </div>
                <div class="info-item">
                    <i class="fas fa-chart-line"></i>
                    <span><strong>Demanda laboral:</strong> ${career.demand}%</span>
                </div>
                <div class="info-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span><strong>Campus:</strong> ${career.campus.join(', ')}</span>
                </div>
            </div>
            
            <div class="career-description">
                <h3>Descripción</h3>
                <p>${career.description}</p>
            </div>
            
            <div class="career-actions">
                <button class="btn btn-secondary" onclick="closeModal()">
                    <i class="fas fa-times"></i>
                    Cerrar
                </button>
                <button class="btn btn-primary" onclick="applyToCareer(${career.id})">
                    <i class="fas fa-file-alt"></i>
                    Solicitar Información
                </button>
            </div>
        </div>
    `;

    elements.careerModal.classList.add('show');
}

// Cerrar modal
function closeModal() {
    elements.careerModal.classList.remove('show');
}

// Aplicar a carrera
function applyToCareer(careerId) {
    const career = state.careers.find(c => c.id === careerId);
    if (career) {
        showToast(`Solicitud enviada para ${career.name}`);
        closeModal();
    }
}

// Manejar envío de formulario
function handleContactSubmit(e) {
    e.preventDefault();
    
    // Validar
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    if (!data.name || !data.email || !data.message) {
        showToast('Por favor, completa todos los campos', 'error');
        return;
    }
    
    // Simular envío
    showToast('Mensaje enviado correctamente');
    e.target.reset();
}

// Manejar navegación
function handleNavClick(e) {
    e.preventDefault();
    
    // Actualizar enlaces activos
    elements.navLinks.forEach(link => link.classList.remove('active'));
    e.target.classList.add('active');
    
    // Scroll suave
    const targetId = e.target.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
        const offset = 80;
        const targetPosition = targetElement.offsetTop - offset;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Manejar scroll
function handleScroll() {
    // Botón scroll top
    if (window.scrollY > 300) {
        elements.scrollTopBtn.classList.add('show');
    } else {
        elements.scrollTopBtn.classList.remove('show');
    }
    
    // Navegación activa
    updateActiveNav();
}

// Scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Actualizar navegación activa
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            elements.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Mostrar toast
function showToast(message, type = 'success') {
    elements.toastMessage.textContent = message;
    elements.toast.classList.add('show');
    
    // Cambiar color según tipo
    const icon = elements.toast.querySelector('i');
    if (type === 'error') {
        icon.className = 'fas fa-exclamation-circle';
        icon.style.color = '#dc3545';
    } else {
        icon.className = 'fas fa-check-circle';
        icon.style.color = '#28a745';
    }
    
    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, 3000);
}

// Animación de contadores
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace('+', '').replace('%', ''));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current) + 
                    (counter.textContent.includes('+') ? '+' : 
                     counter.textContent.includes('%') ? '%' : '');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + 
                    (counter.textContent.includes('+') ? '+' : 
                     counter.textContent.includes('%') ? '%' : '');
            }
        };
        
        updateCounter();
    });
}

// ==============================
// FUNCIONES DE CALENDARIO
// ==============================

// Inicializar calendario
function initCalendar() {
    if (!elements.calendarDays) return;
    
    renderCalendar();
    setupCalendarEvents();
}

// Renderizar calendario
function renderCalendar() {
    const currentDate = calendarData.currentDate;
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();
    
    // Actualizar título del mes
    const monthNames = [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];
    
    elements.currentMonth.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    
    // Obtener primer día del mes y cantidad de días
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    // Ajustar para que la semana empiece en lunes
    const adjustedStartingDay = startingDay === 0 ? 6 : startingDay - 1;
    
    let calendarHTML = '';
    const today = new Date();
    
    // Días vacíos al inicio
    for (let i = 0; i < adjustedStartingDay; i++) {
        calendarHTML += `<div class="day empty"></div>`;
    }
    
    // Días del mes
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentYear, currentMonth, day);
        const isToday = date.toDateString() === today.toDateString();
        const hasEvent = hasEventOnDate(day, currentMonth, currentYear);
        
        let dayClass = 'day';
        if (isToday) dayClass += ' today';
        if (hasEvent) dayClass += ' has-event';
        
        calendarHTML += `<div class="${dayClass}" data-day="${day}">${day}</div>`;
    }
    
    elements.calendarDays.innerHTML = calendarHTML;
    
    // Agregar eventos a los días
    document.querySelectorAll('.day:not(.empty)').forEach(dayElement => {
        dayElement.addEventListener('click', () => {
            const day = parseInt(dayElement.dataset.day);
            showDayEvents(day, currentMonth, currentYear);
        });
    });
}

// Verificar si hay evento en una fecha específica
function hasEventOnDate(day, month, year) {
    return calendarData.events.some(event => 
        event.day === day && 
        event.month === month && 
        event.year === year
    );
}

// Mostrar eventos de un día específico
function showDayEvents(day, month, year) {
    const events = calendarData.events.filter(event => 
        event.day === day && 
        event.month === month && 
        event.year === year
    );
    
    const monthNames = [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];
    
    if (events.length === 0) {
        showToast(`No hay eventos programados para el ${day} de ${monthNames[month]}`);
        return;
    }
    
    const eventsHTML = events.map(event => `
        <div class="day-event">
            <strong>${event.title}</strong><br>
            <small>${event.description}</small><br>
            <small><i class="far fa-clock"></i> ${event.time}</small>
        </div>
    `).join('');
    
    const modalHTML = `
        <div class="day-events-modal">
            <h3>Eventos del ${day} de ${monthNames[month]}</h3>
            <div class="events-container">
                ${eventsHTML}
            </div>
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="closeEventsModal()">
                    <i class="fas fa-times"></i>
                    Cerrar
                </button>
            </div>
        </div>
    `;
    
    showCustomModal(modalHTML);
}

// Configurar eventos del calendario
function setupCalendarEvents() {
    if (elements.prevMonthBtn) {
        elements.prevMonthBtn.addEventListener('click', goToPrevMonth);
    }
    
    if (elements.nextMonthBtn) {
        elements.nextMonthBtn.addEventListener('click', goToNextMonth);
    }
}

// Ir al mes anterior
function goToPrevMonth() {
    calendarData.currentDate.setMonth(calendarData.currentDate.getMonth() - 1);
    renderCalendar();
}

// Ir al mes siguiente
function goToNextMonth() {
    calendarData.currentDate.setMonth(calendarData.currentDate.getMonth() + 1);
    renderCalendar();
}

// Mostrar modal personalizado
function showCustomModal(content) {
    const modal = document.createElement('div');
    modal.className = 'modal show';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 500px;">
            <button class="modal-close" onclick="closeCustomModal(this)">
                <i class="fas fa-times"></i>
            </button>
            ${content}
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Cerrar al hacer clic fuera
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeCustomModal(modal);
        }
    });
    
    // Cerrar con ESC
    const closeOnEsc = (e) => {
        if (e.key === 'Escape') {
            closeCustomModal(modal);
        }
    };
    
    document.addEventListener('keydown', closeOnEsc);
    
    // Guardar referencia para limpiar
    modal._closeOnEsc = closeOnEsc;
}

// Cerrar modal personalizado
function closeCustomModal(element) {
    const modal = element.closest('.modal');
    if (modal) {
        document.removeEventListener('keydown', modal._closeOnEsc);
        modal.remove();
    }
}

// Cerrar modal de eventos (para usar en onclick)
function closeEventsModal() {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.remove();
    }
}

// ==============================
// ESTILOS ADICIONALES
// ==============================

// Agregar estilos adicionales
const additionalStyles = `
    <style>
        /* Estilos para modo oscuro */
        .dark-mode {
            --primary: #3498db;
            --primary-dark: #2980b9;
            --primary-light: #5dade2;
            --secondary: #2ecc71;
            --secondary-dark: #27ae60;
            --accent: #e74c3c;
            --light: #34495e;
            --dark: #ecf0f1;
            --gray: #bdc3c7;
            --gray-light: #2c3e50;
            --shadow: rgba(0, 0, 0, 0.3);
            --card-bg: #2c3e50;
            --body-bg: #1a252f;
            --header-bg: #2c3e50;
            --footer-bg: #2c3e50;
            --modal-bg: #34495e;
            --input-bg: #2c3e50;
            --input-border: #4a6572;
        }
        
        .dark-mode body {
            background-color: var(--body-bg);
            color: var(--dark);
        }
        
        .dark-mode .header {
            background-color: var(--header-bg);
        }
        
        .dark-mode .hero {
            background: linear-gradient(rgba(44, 62, 80, 0.9), rgba(44, 62, 80, 0.9));
        }
        
        .dark-mode .career-card,
        .dark-mode .news-card,
        .dark-mode .calendar-container,
        .dark-mode .contact-container {
            background-color: var(--card-bg);
            border-color: var(--gray-light);
        }
        
        .dark-mode .footer {
            background-color: var(--footer-bg);
        }
        
        .dark-mode .modal-content {
            background-color: var(--modal-bg);
        }
        
        .dark-mode input,
        .dark-mode textarea {
            background-color: var(--input-bg);
            border-color: var(--input-border);
            color: var(--dark);
        }
        
        .dark-mode .form-control:focus {
            border-color: var(--primary);
        }
        
        .dark-mode .day {
            color: var(--dark);
        }
        
        .dark-mode .day.empty {
            background-color: var(--gray-light);
        }
        
        .dark-mode .day.today {
            background-color: var(--primary);
            color: white;
        }
        
        .dark-mode .day.has-event {
            border-color: var(--secondary);
        }
        
        /* Estilos del botón de tema */
        .theme-toggle {
            position: fixed;
            top: 100px;
            right: 20px;
            z-index: 1000;
            background: var(--primary);
            color: white;
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: var(--shadow);
            transition: all 0.3s ease;
        }
        
        .theme-toggle:hover {
            background: var(--primary-dark);
            transform: scale(1.1);
        }
        
        .theme-toggle i {
            font-size: 20px;
        }
        
        /* Estilos para carrera details */
        .career-details {
            padding: 20px 0;
        }
        
        .career-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid var(--gray-light);
        }
        
        .career-header h2 {
            font-size: 28px;
            color: var(--dark);
            margin: 0;
        }
        
        .career-info {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
            padding: 20px;
            background: var(--gray-light);
            border-radius: var(--radius);
        }
        
        .info-item {
            display: flex;
            align-items: center;
            gap: 10px;
            color: var(--dark);
        }
        
        .info-item i {
            color: var(--primary);
            font-size: 20px;
        }
        
        .career-description {
            margin-bottom: 30px;
        }
        
        .career-description h3 {
            font-size: 20px;
            color: var(--dark);
            margin-bottom: 15px;
        }
        
        .career-description p {
            color: var(--gray);
            line-height: 1.8;
        }
        
        .career-actions {
            display: flex;
            gap: 15px;
            justify-content: flex-end;
            padding-top: 20px;
            border-top: 2px solid var(--gray-light);
        }
        
        /* Estilos para modal de eventos del calendario */
        .day-events-modal {
            padding: 20px 0;
        }
        
        .day-events-modal h3 {
            color: var(--dark);
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 2px solid var(--gray-light);
        }
        
        .events-container {
            display: flex;
            flex-direction: column;
            gap: 15px;
            margin-bottom: 25px;
        }
        
        .day-event {
            background: var(--gray-light);
            padding: 15px;
            border-radius: var(--radius);
            border-left: 4px solid var(--primary);
        }
        
        .day-event strong {
            color: var(--dark);
            display: block;
            margin-bottom: 5px;
        }
        
        .day-event small {
            color: var(--gray);
            display: block;
            margin-bottom: 3px;
        }
        
        .day-event small i {
            color: var(--primary);
            margin-right: 5px;
        }
        
        .modal-actions {
            display: flex;
            justify-content: flex-end;
            padding-top: 20px;
            border-top: 2px solid var(--gray-light);
        }
        
        /* Estilos para imágenes con error */
        .image-preloader {
            display: none;
        }
        
        .image-loading {
            background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
            background-size: 200% 100%;
            animation: loading 1.5s infinite;
        }
        
        @keyframes loading {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
        }
        
        .image-error {
            background: #f8f9fa;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #6c757d;
            font-size: 14px;
        }
        
        .image-error i {
            font-size: 24px;
            margin-bottom: 10px;
        }
        
        .dark-mode .image-error {
            background: var(--gray-light);
            color: var(--gray);
        }
        
        /* Estilos para imágenes */
        .career-image,
        .news-image {
            position: relative;
        }
        
        .career-image img,
        .news-image img {
            transition: opacity 0.3s ease;
        }
        
        .career-image img[src*="data:image"],
        .news-image img[src*="data:image"] {
            background: #f8f9fa;
            min-height: 200px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .dark-mode .career-image img[src*="data:image"],
        .dark-mode .news-image img[src*="data:image"] {
            background: var(--gray-light);
        }
        
        .image-placeholder {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
            background-size: 200% 100%;
            animation: loading 1.5s infinite;
            display: none;
        }
        
        .dark-mode .image-placeholder {
            background: linear-gradient(90deg, var(--gray-light) 25%, #4a6572 50%, var(--gray-light) 75%);
        }
        
        .loading .image-placeholder {
            display: block;
        }
        
        .career-image .fallback-icon,
        .news-image .fallback-icon {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 48px;
            color: var(--gray-light);
            z-index: 1;
        }
        
        .image-failed {
            background: linear-gradient(135deg, var(--primary-light), var(--primary));
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: white;
            text-align: center;
            padding: 20px;
        }
        
        .image-failed i {
            font-size: 48px;
            margin-bottom: 10px;
            opacity: 0.7;
        }
        
        .image-failed span {
            font-size: 14px;
            opacity: 0.9;
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', additionalStyles);

// ==============================
// CREAR BOTÓN DE TEMA
// ==============================

// Crear botón de tema si no existe
function createThemeToggleButton() {
    if (!document.getElementById('themeToggle')) {
        const themeToggle = document.createElement('button');
        themeToggle.id = 'themeToggle';
        themeToggle.className = 'theme-toggle';
        themeToggle.title = 'Cambiar tema';
        themeToggle.innerHTML = state.darkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        themeToggle.onclick = toggleTheme;
        
        document.body.appendChild(themeToggle);
    }
}

// Llamar a la función después de cargar el DOM
setTimeout(createThemeToggleButton, 100);