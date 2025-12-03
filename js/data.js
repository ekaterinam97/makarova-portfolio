// ===========================================
// DATA.JS - Данные для портфолио Екатерины Макаровой
// Версия: 3.0 - Компактная
// ===========================================

// Глобальные данные портфолио
const portfolioData = {
    // Категории работ (компактные названия)
    categories: [
        { id: 'all', name: 'Все работы' },
        { id: 'commercial', name: 'Ком. предложения' },
        { id: 'presentations', name: 'Презентации' },
        { id: 'avito', name: 'Avito' },
        { id: 'posters', name: 'Постеры' },
        { id: 'social', name: 'Соцсети' },
        { id: 'marketplace', name: 'Маркетплейсы' }
    ],

    // Все проекты
    projects: [
        {
            id: 1,
            title: "Коммерческое предложение для IT-компании",
            category: "commercial",
            shortDescription: "Минималистичное коммерческое предложение для IT-компании",
            description: "Создание структурированного коммерческого предложения для привлечения B2B-клиентов в IT-секторе. Фокус на ясность, функциональность и визуальную привлекательность.",
            goal: "Разработать коммерческое предложение, которое эффективно презентует услуги компании и увеличивает конверсию в звонки.",
            work: "Анализ целевой аудитории, разработка структуры, создание инфографики, типографика, верстка, подготовка к печати.",
            timeframe: "7 рабочих дней",
            tags: ["бизнес", "IT", "минимализм", "B2B", "инфографика"],
            images: [
                "images/present1.png",
                "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            ],
            featured: true
        },
        {
            id: 2,
            title: "Презентация для стартапа",
            category: "presentations",
            shortDescription: "Инвестиционная презентация для технологического стартапа",
            description: "Разработка инвестиционной презентации для привлечения финансирования. Визуализация бизнес-модели, продуктовой дорожной карты и финансовых прогнозов.",
            goal: "Создать убедительную презентацию, которая поможет привлечь инвестиции и донести потенциал проекта до инвесторов.",
            work: "Разработка концепции, создание слайдов, визуализация данных, типографика, анимация слайдов, подготовка печатной версии.",
            timeframe: "10 рабочих дней",
            tags: ["стартап", "инвестиции", "бизнес", "презентация", "финансы"],
            images: [
                "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            ],
            featured: true
        },
        {
            id: 3,
            title: "Объявления для Avito (премиум сегмент)",
            category: "avito",
            shortDescription: "Серия объявлений для продажи премиум-товаров",
            description: "Создание серии минималистичных объявлений для продажи премиум-товаров на Avito. Акцент на качественные фотографии и четкую структуру информации.",
            goal: "Повышение конверсии просмотров в звонки через качественный дизайн и структурированную подачу информации.",
            work: "Создание шаблонов, подготовка и ретушь фотографий, разработка структуры текста, оптимизация под мобильные устройства.",
            timeframe: "3 рабочих дня",
            tags: ["Avito", "премиум", "продажи", "реклама", "e-commerce"],
            images: [
                "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            ],
            featured: true
        },
        {
            id: 4,
            title: "Афиша музыкального фестиваля",
            category: "posters",
            shortDescription: "Монохромная афиша для летнего музыкального фестиваля",
            description: "Разработка афиши для летнего музыкального фестиваля. Минималистичный дизайн с акцентом на типографику и композицию.",
            goal: "Создание запоминающегося визуала, который привлечет целевую аудиторию и передаст атмосферу мероприятия.",
            work: "Разработка концепции, типографика, композиция, подготовка к печати, адаптация для соцсетей.",
            timeframe: "5 рабочих дней",
            tags: ["фестиваль", "музыка", "афиша", "событие", "типографика"],
            images: [
                "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            ],
            featured: true
        },
        {
            id: 5,
            title: "Контент для Instagram бренда",
            category: "social",
            shortDescription: "Контент-план и дизайн для премиум бренда",
            description: "Разработка монохромного контент-плана и создание контента для Instagram премиум-бренда. Создание узнаваемого визуального стиля.",
            goal: "Создание единого визуального стиля в соцсетях, увеличение вовлеченности и узнаваемости бренда.",
            work: "Разработка стиля, создание шаблонов, подготовка контент-плана, дизайн постов и сторис, анимация.",
            timeframe: "14 рабочих дней",
            tags: ["Instagram", "премиум", "соцсети", "контент", "брендинг"],
            images: [
                "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            ],
            featured: false
        },
        {
            id: 6,
            title: "Карточки товаров для Wildberries",
            category: "marketplace",
            shortDescription: "Карточки товаров для маркетплейса",
            description: "Создание минималистичных карточек товаров для Wildberries. Оптимизация под алгоритмы маркетплейса и повышение конверсии.",
            goal: "Повышение конверсии и CTR через качественный визуал и структурированную подачу информации.",
            work: "Создание шаблонов, подготовка фотографий, разработка описаний, оптимизация под требования маркетплейса.",
            timeframe: "5 рабочих дней",
            tags: ["маркетплейс", "Wildberries", "товары", "оформление", "e-commerce"],
            images: [
                "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            ],
            featured: false
        },
        {
            id: 7,
            title: "Брендбук для косметического бренда",
            category: "commercial",
            shortDescription: "Чёрно-белый брендбук премиум-класса",
            description: "Разработка брендбука для косметического бренда премиум-класса. Создание целостного визуального языка от логотипа до упаковки.",
            goal: "Создание системы брендинга, которая обеспечит узнаваемость и единство визуальной коммуникации.",
            work: "Разработка айдентики, создание гайдлайнов, типографика, цветовая палитра, верстка брендбука.",
            timeframe: "21 рабочий день",
            tags: ["брендинг", "косметика", "айдентика", "гайдлайн", "премиум"],
            images: [
                "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1596703923338-48f1c07e4f2e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            ],
            featured: false
        },
        {
            id: 8,
            title: "Лендинг для архитектурного бюро",
            category: "presentations",
            shortDescription: "Минималистичный лендинг-презентация",
            description: "Создание лендинга для архитектурного бюро с акцентом на портфолио и опыт работы. Минималистичный дизайн с крупными фотографиями проектов.",
            goal: "Презентация портфолио и привлечение новых клиентов через современный и функциональный дизайн.",
            work: "Дизайн интерфейса, разработка структуры, адаптивная верстка, интеграция с CMS.",
            timeframe: "14 рабочих дней",
            tags: ["архитектура", "лендинг", "портфолио", "веб", "презентация"],
            images: [
                "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            ],
            featured: false
        },
        {
            id: 9,
            title: "Каталог продукции для производителя",
            category: "commercial",
            shortDescription: "Полиграфический каталог продукции",
            description: "Разработка и верстка каталога продукции для промышленного производителя. Структурированная подача информации с акцентом на технические характеристики.",
            goal: "Создание удобного для использования каталога, который поможет дилерам и клиентам в выборе продукции.",
            work: "Структурирование информации, дизайн разворотов, верстка, подготовка к печати, создание цифровой версии.",
            timeframe: "18 рабочих дней",
            tags: ["каталог", "полиграфия", "B2B", "техника", "производство"],
            images: [
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            ],
            featured: false
        },
        {
            id: 10,
            title: "Презентация для инвесторов",
            category: "presentations",
            shortDescription: "Презентация инвестиционного проекта",
            description: "Создание презентации для привлечения инвестиций в технологический проект. Визуализация сложных данных и бизнес-процессов.",
            goal: "Донести потенциал проекта до инвесторов через понятную визуализацию данных и четкую структуру.",
            work: "Анализ данных, создание инфографики, дизайн слайдов, анимация, подготовка печатной версии.",
            timeframe: "12 рабочих дней",
            tags: ["инвестиции", "презентация", "бизнес", "данные", "финансы"],
            images: [
                "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            ],
            featured: false
        }
    ],

    // Отзывы клиентов
    testimonials: [
        {
            id: 1,
            text: "Екатерина создала для нас презентацию, которая помогла привлечь инвестиции в размере 2 млн рублей. Профессионализм, внимание к деталям и понимание бизнес-задач на высшем уровне.",
            author: "Александр Петров",
            position: "Основатель IT-стартапа",
            company: "TechSolutions"
        },
        {
            id: 2,
            text: "Работали над серией коммерческих предложений для наших клиентов. Конверсия увеличилась на 40%. Екатерина не просто дизайнер, а стратег, который понимает, как дизайн влияет на бизнес-результаты.",
            author: "Мария Сидорова",
            position: "Маркетинг-директор",
            company: "BusinessGrowth Agency"
        },
        {
            id: 3,
            text: "Заказывали дизайн для карточек товаров на Wildberries. После обновления дизайна продажи выросли на 25%. Очень довольны сотрудничеством, будем обращаться снова.",
            author: "Дмитрий Иванов",
            position: "Владелец магазина",
            company: "PremiumGoods"
        },
        {
            id: 4,
            text: "Екатерина разработала для нас брендбук и серию материалов для соцсетей. Визуальный стиль стал узнаваемым, вовлеченность аудитории выросла в 3 раза. Рекомендую как эксперта в коммерческом дизайне.",
            author: "Ольга Козлова",
            position: "Бренд-менеджер",
            company: "CosmoBeauty"
        }
    ],

    // Данные для анимированной галереи (избранные работы)
    featuredProjects: function() {
        return this.projects.filter(project => project.featured);
    },

    // Получить проекты по категории
    getProjectsByCategory: function(categoryId) {
        if (categoryId === 'all') {
            // Для категории "Все работы" возвращаем случайные проекты
            return this.shuffleArray([...this.projects]);
        }
        return this.projects.filter(project => project.category === categoryId);
    },

    // Перемешать массив (для случайного порядка)
    shuffleArray: function(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    },

    // Получить название категории по ID
    getCategoryName: function(categoryId) {
        const category = this.categories.find(cat => cat.id === categoryId);
        return category ? category.name : categoryId;
    },

    // Найти проект по ID
    getProjectById: function(projectId) {
        return this.projects.find(project => project.id === projectId);
    }
};

// Данные для главного экрана
const heroData = {
    name: "Екатерина Макарова",
    title: "Дизайнер",
    stats: [
        { number: 200, label: "клиентов" },
        { number: 7, label: "лет опыта" },
        { number: 100, label: "исполнительность", isPercent: true }
    ]
};

// Экспорт данных
window.portfolioData = portfolioData;
window.heroData = heroData;

console.log("✅ data.js успешно загружен");