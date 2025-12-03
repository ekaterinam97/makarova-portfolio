// ===========================================
// MAIN.JS - Основная логика сайта портфолио
// Версия: 3.0 - Компактная с автопрокруткой галереи
// ===========================================

// Глобальные переменные
let currentCategory = 'all';
let displayedProjects = 6;
let totalProjects = portfolioData.projects.length;
let modalSwiper = null;
let testimonialsSwiper = null;
let categoriesSwiper = null;
let galleryAnimation = null;
let isGalleryPaused = false;

// Глобальные переменные для полноэкранной галереи
let currentFullscreenImages = [];
let currentFullscreenIndex = 0;
let fullscreenGallery = null;

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log("Сайт Екатерины Макаровой загружается...");
    
    // Инициализация компонентов
    initPreloader();
    initMobileMenu();
    initSmoothScroll();
    initAnimations();
    initCounters();
    
    // Загрузка контента
    loadContinuousGallery();
    loadPortfolio();
    loadTestimonials();
    
    // Настройка свайперов
    initCategorySwiper();
    initTestimonialsSwiper();
    
    // Настройка событий
    setupEventListeners();
    
    // Установка текущего года
    setCurrentYear();
    
    // Настройка навыков с описанием
    setupSkillsDescriptions();
    
    // Отметка о загрузке
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// ========== ИНИЦИАЛИЗАЦИЯ ==========

// Preloader
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 300);
        }, 1000);
    }
}

// Мобильное меню
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const closeMenu = document.getElementById('closeMenu');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        if (closeMenu) {
            closeMenu.addEventListener('click', () => {
                closeMobileMenu();
            });
        }
        
        // Закрытие при клике на ссылку
        const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-contact-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });
        
        function closeMobileMenu() {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
}

// Плавная прокрутка
function initSmoothScroll() {
    const scrollLinks = document.querySelectorAll('[data-scroll-to]');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('data-scroll-to');
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Закрытие мобильного меню
                if (window.innerWidth <= 1024) {
                    const mobileMenu = document.getElementById('mobileMenu');
                    const menuToggle = document.getElementById('menuToggle');
                    
                    if (mobileMenu && mobileMenu.classList.contains('active')) {
                        mobileMenu.classList.remove('active');
                        menuToggle.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                }
                
                // Прокрутка к элементу
                const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Анимации при скролле
function initAnimations() {
    const animateElements = document.querySelectorAll('.fade-in');
    
    if (animateElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animateElements.forEach(element => {
            observer.observe(element);
        });
    }
}

// Анимация счетчиков
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    if (counters.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });
        
        counters.forEach(counter => {
            observer.observe(counter);
        });
    }
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target + (element.textContent.includes('%') ? '%' : '+');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (element.textContent.includes('%') ? '%' : '+');
        }
    }, 16);
}

// ========== НЕПРЕРЫВНАЯ ГАЛЕРЕЯ ==========

// Загрузка непрерывной галереи
function loadContinuousGallery() {
    const galleryTrack = document.getElementById('galleryTrack');
    
    if (!galleryTrack) return;
    
    // Получаем избранные проекты
    const featuredProjects = portfolioData.featuredProjects();
    
    // Если проектов меньше 3, дублируем
    let projectsToShow = [...featuredProjects];
    while (projectsToShow.length < 6) {
        projectsToShow = [...projectsToShow, ...featuredProjects];
    }
    
    // Создаем три копии для непрерывной прокрутки
    const projectsTripled = [...projectsToShow, ...projectsToShow, ...projectsToShow];
    
    // Очищаем и заполняем галерею
    galleryTrack.innerHTML = '';
    
    projectsTripled.forEach((project, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item fade-in';
        galleryItem.dataset.id = project.id;
        
        galleryItem.innerHTML = `
            <img src="${project.images[0]}" alt="${project.title}" loading="lazy">
            <div class="gallery-overlay">
                <h3>${project.title}</h3>
                <p>${portfolioData.getCategoryName(project.category)}</p>
            </div>
        `;
        
        // Обработчики для паузы/возобновления
        galleryItem.addEventListener('mouseenter', () => {
            isGalleryPaused = true;
            galleryTrack.style.animationPlayState = 'paused';
        });
        
        galleryItem.addEventListener('mouseleave', () => {
            isGalleryPaused = false;
            galleryTrack.style.animationPlayState = 'running';
        });
        
        // Открытие модального окна
        galleryItem.addEventListener('click', () => {
            openProjectModal(project.id);
        });
        
        galleryTrack.appendChild(galleryItem);
    });
    
    // Запускаем анимацию
    startGalleryAnimation();
}

// Запуск анимации галереи
function startGalleryAnimation() {
    const galleryTrack = document.getElementById('galleryTrack');
    if (!galleryTrack) return;
    
    // Сброс анимации
    galleryTrack.style.animation = 'none';
    void galleryTrack.offsetWidth; // Trigger reflow
    galleryTrack.style.animation = 'scrollGallery 30s linear infinite';
    galleryTrack.style.animationPlayState = 'running';
    
    // Перезапуск анимации при завершении
    galleryTrack.addEventListener('animationiteration', () => {
        // Плавный переход в начало
        setTimeout(() => {
            const firstItems = galleryTrack.children.length / 3;
            for (let i = 0; i < firstItems; i++) {
                galleryTrack.appendChild(galleryTrack.children[0]);
            }
        }, 50);
    });
}

// ========== ПОРТФОЛИО С КАТЕГОРИЯМИ ==========

// Загрузка портфолио
function loadPortfolio() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const loadMoreContainer = document.getElementById('loadMoreContainer');
    
    if (!portfolioGrid) return;
    
    // Очищаем контейнер
    portfolioGrid.innerHTML = '';
    
    // Получаем проекты по категории
    const projects = portfolioData.getProjectsByCategory(currentCategory);
    totalProjects = projects.length;
    
    // Отображаем первые N проектов
    const projectsToShow = projects.slice(0, displayedProjects);
    
    // Создаем карточки
    projectsToShow.forEach(project => {
        const card = createPortfolioCard(project);
        portfolioGrid.appendChild(card);
    });
    
    // Показ/скрытие кнопки "Показать еще"
    if (loadMoreContainer) {
        if (displayedProjects >= totalProjects) {
            loadMoreContainer.style.display = 'none';
        } else {
            loadMoreContainer.style.display = 'block';
        }
    }
    
    // Обработчик кнопки "Показать еще"
    if (loadMoreBtn) {
        loadMoreBtn.onclick = function() {
            displayedProjects += 3;
            loadPortfolio();
        };
    }
}

// Создание карточки проекта (компактная версия)
function createPortfolioCard(project) {
    const card = document.createElement('div');
    card.className = 'portfolio-card fade-in';
    card.dataset.id = project.id;
    
    // Создаем мини-слайдер
    let slidesHTML = '';
    project.images.forEach((image, index) => {
        slidesHTML += `<img src="${image}" alt="${project.title} - ${index + 1}" loading="lazy">`;
    });
    
    card.innerHTML = `
        <div class="card-gallery">
            ${slidesHTML}
            <div class="card-slider-nav">
                <button class="slider-btn prev-btn">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <button class="slider-btn next-btn">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>
            <div class="card-category-overlay">
                ${portfolioData.getCategoryName(project.category)}
            </div>
        </div>
    `;
    
    // Добавляем функционал мини-слайдера
    setupCardSlider(card, project.images.length);
    
    // Открытие модального окна при клике на карточку
    card.addEventListener('click', (e) => {
        // Игнорируем клики по кнопкам слайдера
        if (!e.target.closest('.slider-btn')) {
            openProjectModal(project.id);
        }
    });
    
    return card;
}

// Настройка слайдера в карточке
function setupCardSlider(card, totalImages) {
    const gallery = card.querySelector('.card-gallery');
    const images = gallery.querySelectorAll('img');
    const prevBtn = card.querySelector('.prev-btn');
    const nextBtn = card.querySelector('.next-btn');
    
    let currentSlide = 0;
    
    // Показываем только первое изображение
    images.forEach((img, index) => {
        img.style.display = index === 0 ? 'block' : 'none';
    });
    
    // Функция переключения слайдов
    function showSlide(index) {
        images.forEach(img => img.style.display = 'none');
        images[index].style.display = 'block';
        currentSlide = index;
    }
    
    // Обработчики кнопок
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            let newIndex = currentSlide - 1;
            if (newIndex < 0) newIndex = totalImages - 1;
            showSlide(newIndex);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            let newIndex = currentSlide + 1;
            if (newIndex >= totalImages) newIndex = 0;
            showSlide(newIndex);
        });
    }
    
    // Свайп для мобильных устройств
    let startX = 0;
    let endX = 0;
    
    gallery.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    }, { passive: true });
    
    gallery.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 30;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Свайп влево - следующий слайд
                let newIndex = currentSlide + 1;
                if (newIndex >= totalImages) newIndex = 0;
                showSlide(newIndex);
            } else {
                // Свайп вправо - предыдущий слайд
                let newIndex = currentSlide - 1;
                if (newIndex < 0) newIndex = totalImages - 1;
                showSlide(newIndex);
            }
        }
    }
}

// Инициализация свайпера для категорий
function initCategorySwiper() {
    const categoriesSwiperEl = document.querySelector('.categories-swiper');
    
    if (categoriesSwiperEl && window.innerWidth <= 768) {
        categoriesSwiper = new Swiper('.categories-swiper', {
            slidesPerView: 'auto',
            spaceBetween: 8,
            freeMode: true,
            mousewheel: true,
            grabCursor: true,
            resistanceRatio: 0
        });
    }
}

// Инициализация свайпера для отзывов
function initTestimonialsSwiper() {
    const testimonialsSwiperEl = document.querySelector('.testimonials-swiper');
    
    if (testimonialsSwiperEl) {
        testimonialsSwiper = new Swiper('.testimonials-swiper', {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 20,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 30
                }
            }
        });
    }
}

// Загрузка отзывов
function loadTestimonials() {
    const testimonialsContainer = document.querySelector('.testimonials-swiper .swiper-wrapper');
    
    if (!testimonialsContainer) return;
    
    // Очистка контейнера
    testimonialsContainer.innerHTML = '';
    
    // Добавление отзывов
    portfolioData.testimonials.forEach(testimonial => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        
        slide.innerHTML = `
            <div class="testimonial-card">
                <p class="testimonial-text">${testimonial.text}</p>
                <div class="testimonial-author">
                    <div class="author-avatar">
                        ${testimonial.author.charAt(0)}
                    </div>
                    <div class="author-info">
                        <h4>${testimonial.author}</h4>
                        <p>${testimonial.position}, ${testimonial.company}</p>
                    </div>
                </div>
            </div>
        `;
        
        testimonialsContainer.appendChild(slide);
    });
    
    // Обновление свайпера если он существует
    if (testimonialsSwiper) {
        testimonialsSwiper.update();
    }
}

// ========== НАВЫКИ С ОПИСАНИЕМ ==========

// Настройка описаний навыков
function setupSkillsDescriptions() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        const description = item.getAttribute('data-description');
        
        if (description) {
            // Создаем элемент с описанием
            const descriptionEl = document.createElement('div');
            descriptionEl.className = 'skill-description';
            descriptionEl.textContent = description;
            item.appendChild(descriptionEl);
            
            // Обработчики для показа/скрытия
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                
                // Закрываем другие открытые описания
                document.querySelectorAll('.skill-item.active').forEach(activeItem => {
                    if (activeItem !== item) {
                        activeItem.classList.remove('active');
                    }
                });
                
                // Переключаем текущее
                item.classList.toggle('active');
            });
        }
    });
    
    // Закрытие описаний при клике вне
    document.addEventListener('click', () => {
        document.querySelectorAll('.skill-item.active').forEach(item => {
            item.classList.remove('active');
        });
    });
}

// ========== МОДАЛЬНОЕ ОКНО ==========

// Открытие модального окна с проектом
function openProjectModal(projectId) {
    const modal = document.getElementById('projectModal');
    const project = portfolioData.getProjectById(projectId);
    
    if (!project || !modal) return;
    
    // Заполнение информации о проекте
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalCategory').textContent = portfolioData.getCategoryName(project.category);
    document.getElementById('modalGoal').textContent = project.goal;
    document.getElementById('modalWork').textContent = project.work;
    document.getElementById('modalTimeframe').textContent = project.timeframe;
    document.getElementById('modalDescription').textContent = project.description;
    
    // Заполнение тегов
    const tagsContainer = document.getElementById('modalTags');
    if (tagsContainer) {
        tagsContainer.innerHTML = '';
        
        project.tags.forEach(tag => {
            const tagElement = document.createElement('span');
            tagElement.className = 'modal-tag';
            tagElement.textContent = tag;
            tagsContainer.appendChild(tagElement);
        });
    }
    
    // Настройка слайдера
    const swiperWrapper = document.querySelector('.modal-swiper .swiper-wrapper');
    if (swiperWrapper) {
        swiperWrapper.innerHTML = '';
        
        project.images.forEach(image => {
            const slide = document.createElement('div');
            slide.className = 'swiper-slide';
            slide.innerHTML = `<img src="${image}" alt="${project.title}" loading="lazy">`;
            swiperWrapper.appendChild(slide);
        });
    }
    
    // Инициализация или обновление Swiper
    if (modalSwiper) {
        modalSwiper.destroy();
    }
    
    modalSwiper = new Swiper('.modal-swiper', {
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        keyboard: {
            enabled: true,
        },
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        }
    });
    
    // Показ модального окна
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Плавное появление
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

// Закрытие модального окна
function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    
    if (!modal) return;
    
    modal.style.opacity = '0';
    
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }, 300);
}

// ========== ФОРМА ОБРАТНОЙ СВЯЗИ ==========

// Обработка формы
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = document.getElementById('contactForm');
    
    // Валидация формы
    const name = form.querySelector('#name').value;
    const contact = form.querySelector('#contact').value;
    const contactValue = form.querySelector('#contactValue').value;
    const message = form.querySelector('#message').value;
    
    if (!name || !contact || !contactValue || !message) {
        showNotification('Пожалуйста, заполните все обязательные поля', 'error');
        return;
    }
    
    // Симуляция отправки (в реальном проекте - отправка на сервер)
    showNotification('Заявка успешно отправлена! Я свяжусь с вами в течение 24 часов.', 'success');
    
    // Очистка формы
    form.reset();
    
    // Здесь можно добавить реальную отправку на сервер
    /*
    fetch('send-mail.php', {
        method: 'POST',
        body: new FormData(form)
    })
    .then(response => response.json())
    .then(data => {
        showNotification(data.message, data.success ? 'success' : 'error');
        if (data.success) form.reset();
    })
    .catch(error => {
        showNotification('Ошибка отправки. Пожалуйста, попробуйте еще раз.', 'error');
    });
    */
}

// Показ уведомления
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    
    if (!notification) return;
    
    const notificationText = notification.querySelector('p');
    const notificationIcon = notification.querySelector('i');
    
    if (notificationText) notificationText.textContent = message;
    if (notificationIcon) {
        notificationIcon.className = type === 'success' 
            ? 'fas fa-check-circle' 
            : 'fas fa-exclamation-circle';
        notificationIcon.style.color = type === 'success' ? '#4CAF50' : '#f44336';
    }
    
    notification.classList.add('show');
    
    // Автоматическое скрытие через 5 секунд
    setTimeout(() => {
        notification.classList.remove('show');
    }, 5000);
}

// ========== НАСТРОЙКА СОБЫТИЙ ==========

function setupEventListeners() {
    // Кнопки категорий
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Удаляем активный класс у всех кнопок
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Добавляем активный класс текущей кнопке
            this.classList.add('active');
            
            // Обновляем текущую категорию
            currentCategory = this.dataset.category;
            displayedProjects = 6;
            
            // Перезагружаем портфолио
            loadPortfolio();
        });
    });
    
    // Кнопка "Связаться со мной" в герое
    const contactTrigger = document.getElementById('contactTrigger');
    if (contactTrigger) {
        contactTrigger.addEventListener('click', () => {
            const contactSection = document.getElementById('contact');
            const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
            
            if (contactSection) {
                const targetPosition = contactSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Форма обратной связи
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Модальное окно
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.getElementById('projectModal');
    
    if (modalClose) {
        modalClose.addEventListener('click', closeProjectModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeProjectModal();
            }
        });
    }
    
    // Закрытие модального окна по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProjectModal();
        }
    });
    
    // Обновление свайперов при изменении размера окна
    window.addEventListener('resize', handleResize);
}

// Обработчик изменения размера окна
function handleResize() {
    // Категории
    if (categoriesSwiper) {
        categoriesSwiper.destroy();
        categoriesSwiper = null;
    }
    initCategorySwiper();
    
    // Отзывы
    if (testimonialsSwiper) {
        testimonialsSwiper.update();
    }
    
    // Галерея
    const galleryTrack = document.getElementById('galleryTrack');
    if (galleryTrack) {
        startGalleryAnimation();
    }
}

// ========== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ==========

// Установка текущего года в футере
function setCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Проверка поддержки touch-событий
function isTouchDevice() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

// Добавление класса для touch-устройств
if (isTouchDevice()) {
    document.body.classList.add('touch-device');
}

// Экспорт функций для глобального использования
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.showNotification = showNotification;

// Инициализация после полной загрузки
window.addEventListener('load', function() {
    // Дополнительная инициализация
    initAnimations();
    initCounters();
    
    // Очистка preloader если всё ещё виден
    const preloader = document.querySelector('.preloader');
    if (preloader && preloader.style.display !== 'none') {
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 300);
    }
    
    console.log("Сайт полностью загружен и готов!");
	
	// ===========================================
// ФИКС ДЛЯ КНОПОК КАТЕГОРИЙ
// ===========================================

// Ждем полной загрузки страницы
window.addEventListener('load', function() {
    console.log("Страница загружена, настраиваем категории...");
    
    // Находим ВСЕ кнопки категорий
    const categoryButtons = document.querySelectorAll('.category-btn');
    console.log("Найдено кнопок:", categoryButtons.length);
    
    // Для каждой кнопки добавляем обработчик клика
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            console.log("Клик по кнопке:", this.textContent);
            
            // 1. Убираем выделение у ВСЕХ кнопок
            categoryButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.style.backgroundColor = '';
                btn.style.color = '';
            });
            
            // 2. Выделяем НАЖАТУЮ кнопку
            this.classList.add('active');
            this.style.backgroundColor = '#000000';
            this.style.color = '#FFFFFF';
            
            // 3. Запоминаем выбранную категорию
            const selectedCategory = this.getAttribute('data-category');
            console.log("Выбрана категория:", selectedCategory);
            
            // 4. Перезагружаем портфолио с этой категорией
            if (typeof loadPortfolio === 'function') {
                currentCategory = selectedCategory;
                displayedProjects = 6;
                loadPortfolio();
            }
        });
    });
    
    // Делаем первую кнопку активной
    if (categoryButtons.length > 0) {
        categoryButtons[0].classList.add('active');
        categoryButtons[0].style.backgroundColor = '#000000';
        categoryButtons[0].style.color = '#FFFFFF';
    }
});
// ========== ПОЛНОЭКРАННАЯ ГАЛЕРЕЯ ==========

// Открытие полноэкранной галереи
function openFullscreenGallery(images, startIndex = 0) {
    console.log('Открываем полноэкранную галерею');
    
    const gallery = document.getElementById('fullscreenGallery');
    const slidesContainer = document.getElementById('fullscreenSlides');
    const paginationContainer = document.getElementById('fullscreenPagination');
    
    if (!gallery || !slidesContainer) return;
    
    // Сохраняем текущие изображения и индекс
    currentFullscreenImages = images;
    currentFullscreenIndex = startIndex;
    
    // Очищаем контейнеры
    slidesContainer.innerHTML = '';
    paginationContainer.innerHTML = '';
    
    // Создаем слайды
    images.forEach((image, index) => {
        const slide = document.createElement('div');
        slide.className = `fullscreen-slide ${index === startIndex ? 'active' : ''}`;
        slide.dataset.index = index;
        
        slide.innerHTML = `<img src="${image}" alt="Фото ${index + 1}">`;
        slidesContainer.appendChild(slide);
        
        // Создаем точки пагинации
        const dot = document.createElement('div');
        dot.className = `dot ${index === startIndex ? 'active' : ''}`;
        dot.dataset.index = index;
        dot.addEventListener('click', () => goToFullscreenSlide(index));
        paginationContainer.appendChild(dot);
    });
    
    // Показываем галерею
    gallery.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Обновляем навигацию
    updateFullscreenNavigation();
}

// Закрытие полноэкранной галереи
function closeFullscreenGallery() {
    console.log('Закрываем полноэкранную галерею');
    
    const gallery = document.getElementById('fullscreenGallery');
    if (!gallery) return;
    
    gallery.classList.remove('active');
    document.body.style.overflow = '';
    
    // Очищаем данные
    currentFullscreenImages = [];
    currentFullscreenIndex = 0;
}

// Переход к конкретному слайду
function goToFullscreenSlide(index) {
    if (index < 0) index = currentFullscreenImages.length - 1;
    if (index >= currentFullscreenImages.length) index = 0;
    
    currentFullscreenIndex = index;
    
    // Обновляем отображение слайдов
    const slides = document.querySelectorAll('.fullscreen-slide');
    const dots = document.querySelectorAll('.fullscreen-pagination .dot');
    
    slides.forEach(slide => {
        slide.classList.remove('active');
        if (parseInt(slide.dataset.index) === index) {
            slide.classList.add('active');
        }
    });
    
    dots.forEach(dot => {
        dot.classList.remove('active');
        if (parseInt(dot.dataset.index) === index) {
            dot.classList.add('active');
        }
    });
    
    updateFullscreenNavigation();
}

// Следующий слайд
function nextFullscreenSlide() {
    goToFullscreenSlide(currentFullscreenIndex + 1);
}

// Предыдущий слайд
function prevFullscreenSlide() {
    goToFullscreenSlide(currentFullscreenIndex - 1);
}

// Обновление состояния навигации
function updateFullscreenNavigation() {
    // Можно добавить логику скрытия стрелок на первом/последнем слайде
    console.log(`Текущий слайд: ${currentFullscreenIndex + 1}/${currentFullscreenImages.length}`);
}

// Назначение событий для полноэкранной галереи
function initFullscreenGallery() {
    const gallery = document.getElementById('fullscreenGallery');
    const closeBtn = document.getElementById('closeFullscreen');
    const prevBtn = document.getElementById('fullscreenPrev');
    const nextBtn = document.getElementById('fullscreenNext');
    
    if (gallery) {
        // Закрытие по клику на фон
        gallery.addEventListener('click', function(e) {
            if (e.target === gallery) {
                closeFullscreenGallery();
            }
        });
        
        // Закрытие по Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && gallery.classList.contains('active')) {
                closeFullscreenGallery();
            }
            
            // Навигация стрелками
            if (gallery.classList.contains('active')) {
                if (e.key === 'ArrowLeft') {
                    prevFullscreenSlide();
                }
                if (e.key === 'ArrowRight') {
                    nextFullscreenSlide();
                }
            }
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeFullscreenGallery);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevFullscreenSlide);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', nextFullscreenSlide);
    }
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    initFullscreenGallery();
    
    // Также можно закрывать по свайпу
    const gallery = document.getElementById('fullscreenGallery');
    if (gallery) {
        let startX = 0;
        let endX = 0;
        
        gallery.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });
        
        gallery.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextFullscreenSlide(); // Свайп влево
                } else {
                    prevFullscreenSlide(); // Свайп вправо
                }
            }
        }, { passive: true });
    }
});
});