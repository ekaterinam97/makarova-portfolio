// gallery.js - Полноэкранная галерея для портфолио

// Глобальные переменные
let currentFullscreenImages = [];
let currentFullscreenIndex = 0;

// Функция для добавления возможности увеличения фото в модалке
function enableImageZoom() {
    console.log('Включаем увеличение фото в модалке...');
    
    // Ждем немного, чтобы Swiper загрузился
    setTimeout(() => {
        const slides = document.querySelectorAll('.modal-swiper .swiper-slide');
        console.log('Найдено слайдов для увеличения:', slides.length);
        
        slides.forEach((slide, index) => {
            // Делаем фото кликабельными
            slide.style.cursor = 'zoom-in';
            
            // Находим изображение внутри слайда
            const img = slide.querySelector('img');
            if (img) {
                // Сохраняем src изображения в data-атрибут
                slide.dataset.imageSrc = img.src;
                
                // Добавляем обработчик клика
                slide.addEventListener('click', function(e) {
                    // Не открываем полноэкранный режим при клике на кнопки Swiper
                    if (e.target.closest('.swiper-button-next') || 
                        e.target.closest('.swiper-button-prev') ||
                        e.target.closest('.swiper-pagination')) {
                        return;
                    }
                    
                    // Получаем все изображения из текущей модалки
                    const modalImages = [];
                    document.querySelectorAll('.modal-swiper .swiper-slide img').forEach(img => {
                        modalImages.push(img.src);
                    });
                    
                    // Открываем полноэкранную галерею
                    openFullscreenGallery(modalImages, index);
                });
            }
        });
    }, 500);
}

// Открытие полноэкранной галереи
function openFullscreenGallery(images, startIndex = 0) {
    console.log('Открываем полноэкранную галерею');
    
    // Создаем или находим галерею
    let gallery = document.getElementById('fullscreenGallery');
    
    // Если галереи нет - создаем её
    if (!gallery) {
        createFullscreenGallery();
        gallery = document.getElementById('fullscreenGallery');
    }
    
    // Сохраняем данные
    currentFullscreenImages = images;
    currentFullscreenIndex = startIndex;
    
    // Заполняем галерею
    fillFullscreenGallery(images, startIndex);
    
    // Показываем галерею
    gallery.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Блокируем скролл под галереей
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
}

// Создание HTML структуры галереи
function createFullscreenGallery() {
    const galleryHTML = `
        <div class="fullscreen-gallery" id="fullscreenGallery">
            <button class="close-fullscreen" id="closeFullscreen">
                <i class="fas fa-times"></i>
            </button>
            
            <div class="fullscreen-nav">
                <button class="fullscreen-prev" id="fullscreenPrev">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <button class="fullscreen-next" id="fullscreenNext">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>
            
            <div class="fullscreen-slides" id="fullscreenSlides">
                <!-- Слайды будут добавляться здесь -->
            </div>
            
            <div class="fullscreen-pagination" id="fullscreenPagination">
                <!-- Точки будут добавляться здесь -->
            </div>
        </div>
    `;
    
    // Добавляем галерею в конец body
    document.body.insertAdjacentHTML('beforeend', galleryHTML);
    
    // Назначаем события
    setupFullscreenEvents();
}

// Заполнение галереи изображениями
function fillFullscreenGallery(images, startIndex) {
    const slidesContainer = document.getElementById('fullscreenSlides');
    const paginationContainer = document.getElementById('fullscreenPagination');
    
    if (!slidesContainer || !paginationContainer) return;
    
    // Очищаем контейнеры
    slidesContainer.innerHTML = '';
    paginationContainer.innerHTML = '';
    
    // Создаем слайды
    images.forEach((image, index) => {
        // Слайд
        const slide = document.createElement('div');
        slide.className = `fullscreen-slide ${index === startIndex ? 'active' : ''}`;
        slide.dataset.index = index;
        
        slide.innerHTML = `<img src="${image}" alt="Фото ${index + 1}" loading="lazy">`;
        slidesContainer.appendChild(slide);
        
        // Точка пагинации
        const dot = document.createElement('div');
        dot.className = `dot ${index === startIndex ? 'active' : ''}`;
        dot.dataset.index = index;
        dot.addEventListener('click', () => goToFullscreenSlide(index));
        paginationContainer.appendChild(dot);
    });
}

// Переход к слайду
function goToFullscreenSlide(index) {
    if (!currentFullscreenImages.length) return;
    
    // Корректируем индекс
    if (index < 0) index = currentFullscreenImages.length - 1;
    if (index >= currentFullscreenImages.length) index = 0;
    
    currentFullscreenIndex = index;
    
    // Обновляем слайды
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
}

// Следующий слайд
function nextFullscreenSlide() {
    goToFullscreenSlide(currentFullscreenIndex + 1);
}

// Предыдущий слайд
function prevFullscreenSlide() {
    goToFullscreenSlide(currentFullscreenIndex - 1);
}

// Закрытие галереи
function closeFullscreenGallery() {
    const gallery = document.getElementById('fullscreenGallery');
    if (!gallery) return;
    
    gallery.classList.remove('active');
    
    // Восстанавливаем скролл
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.width = '';
    
    // Очищаем данные
    currentFullscreenImages = [];
    currentFullscreenIndex = 0;
}

// Настройка событий
function setupFullscreenEvents() {
    // Кнопка закрытия
    const closeBtn = document.getElementById('closeFullscreen');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeFullscreenGallery);
    }
    
    // Стрелки навигации
    const prevBtn = document.getElementById('fullscreenPrev');
    const nextBtn = document.getElementById('fullscreenNext');
    
    if (prevBtn) prevBtn.addEventListener('click', prevFullscreenSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextFullscreenSlide);
    
    // Закрытие по клику на фон
    const gallery = document.getElementById('fullscreenGallery');
    if (gallery) {
        gallery.addEventListener('click', function(e) {
            if (e.target === gallery) {
                closeFullscreenGallery();
            }
        });
    }
    
    // Управление клавиатурой
    document.addEventListener('keydown', function(e) {
        const gallery = document.getElementById('fullscreenGallery');
        if (!gallery || !gallery.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeFullscreenGallery();
        } else if (e.key === 'ArrowLeft') {
            prevFullscreenSlide();
        } else if (e.key === 'ArrowRight') {
            nextFullscreenSlide();
        }
    });
    
    // Свайп для мобильных
    if (gallery) {
        let startX = 0;
        
        gallery.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });
        
        gallery.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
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
}

// Автоматическое включение при загрузке
document.addEventListener('DOMContentLoaded', function() {
    console.log('Галерея загружена');
    
    // Проверяем каждые 500мс, когда открывается модалка
    setInterval(() => {
        const modal = document.getElementById('projectModal');
        if (modal && modal.classList.contains('active')) {
            // Если модалка открыта, включаем увеличение
            enableImageZoom();
        }
    }, 500);
});

// Экспортируем функции для использования в других файлах
window.enableImageZoom = enableImageZoom;
window.openFullscreenGallery = openFullscreenGallery;
window.closeFullscreenGallery = closeFullscreenGallery;