(() => {
    "use strict";
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [
        ...root.querySelectorAll(selector),
    ];
    // All photographs are bundled locally. This keeps them compatible with the
    // server Content-Security-Policy and prevents a remote CDN from replacing them.
    const ASSET_VERSION = "20261130-review2";
    const asset = (file) => `assets/${file}?v=${ASSET_VERSION}`;
    const iconSvg = (name) => {
        const paths = {
            mountain:
                '<path d="m3 20 7-12 4 6 3-4 4 10H3Z"/><path d="m8 12 2 2 2-2"/>',
            bed: '<path d="M3 19V8m0 7h18v4M3 11h7a3 3 0 0 1 3 3v1H3v-4Zm10 4V9h5a3 3 0 0 1 3 3v3h-8Z"/><path d="M6 8V6m12 3V7"/>',
            waves: '<path d="M2 8c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M2 14c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M2 20c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/>',
            hospitality:
                '<path d="M3 20h18M5 20v-3a7 7 0 0 1 14 0v3"/><path d="M12 10V6m-2 0h4"/><path d="M8 16h.01M16 16h.01"/>',
            restaurant:
                '<path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 3v18m0-18c2 2 3 5 3 8h-6c0-3 1-6 3-8Z"/>',
            car: '<path d="m5 11 1.5-5h11l1.5 5M3 11h18v7H3z"/><path d="M6 18v2m12-2v2M6 14h.01M18 14h.01"/>',
            "map-pin":
                '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
            ski: '<path d="m7 3 10 18M13 3 3 21M5 8l5-3m4 14 5-3"/>',
            family: '<path d="M16 20v-1.5a4.5 4.5 0 0 0-9 0V20M11.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM19 20v-1.5a4 4 0 0 0-3-3.87M17 4.2a3.5 3.5 0 0 1 0 6.6"/>',
            laptop: '<rect x="4" y="4" width="16" height="12" rx="1.5"/><path d="M2 20h20l-2-4H4l-2 4Z"/>',
        };
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.mountain}</svg>`;
    };
    const fallbackRates = {
        standard: 6900,
        comfort: 8900,
        deluxe: 11900,
        suite: 16900,
    };
    const roomData = [
        {
            id: "standard",
            name: "Стандарт",
            short: "Лаконичный номер для отдыха вдвоём.",
            area: "22–24 м²",
            guests: "до 2 гостей",
            beds: "King или Twin",
            image: "room-standard.jpg",
            tag: "Для двоих",
            description:
                "Светлый номер с удобной кроватью, рабочей зоной и продуманным хранением. Подойдёт для короткой поездки вдвоём или активного отдыха на склонах.",
            amenities: [
                "Кровать King / Twin",
                "Душевая кабина",
                "Рабочий стол",
                "Smart TV",
                "Чайная станция",
                "Сейф",
            ],
        },
        {
            id: "comfort",
            name: "Комфорт Twin",
            short: "Две отдельные кровати и больше пространства.",
            area: "27–30 м²",
            guests: "до 2 гостей",
            beds: "2 кровати Twin",
            image: "room-comfort.jpg",
            tag: "Чаще выбирают",
            description:
                "Номер с двумя отдельными кроватями, увеличенной ванной зоной и пространством для багажа. Удобный вариант для друзей или коллег, путешествующих вместе.",
            amenities: [
                "Две кровати Twin",
                "Ванная комната",
                "Рабочая зона",
                "Smart TV",
                "Кофемашина",
                "Сейф",
            ],
        },
        {
            id: "deluxe",
            name: "Делюкс",
            short: "Гостиная зона и приятные виды на горы.",
            area: "32–36 м²",
            guests: "до 3 гостей",
            beds: "King + sofa",
            image: "room-deluxe.jpg",
            tag: "Вид на горы",
            description:
                "Просторный номер с отдельной гостиной зоной и широким окном. Здесь удобно устроить тихий вечер после прогулки или провести неспешное утро.",
            amenities: [
                "Кровать King",
                "Гостиная зона",
                "Ванная комната",
                "Халаты и тапочки",
                "Кофемашина",
                "Расширенный minibar",
            ],
        },
        {
            id: "suite",
            name: "Сьют",
            short: "Отдельная гостиная, спальня и панорамное пространство.",
            area: "46–52 м²",
            guests: "до 4 гостей",
            beds: "King + sofa bed",
            image: "room-suite.jpg",
            tag: "Особый повод",
            description:
                "Номер для длительного проживания и особых поводов: отдельная гостиная, спальня, два телевизора и просторная ванная комната.",
            amenities: [
                "Отдельная спальня",
                "Гостиная с диваном",
                "Ванна и душ",
                "Два Smart TV",
                "Кофемашина",
                "Приветственный набор",
            ],
        },
    ];
    let content = { offers: [], events: [], settings: {} };

    const escapeHtml = (value = "") =>
        String(value).replace(
            /[&<>"']/g,
            (char) =>
                ({
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#39;",
                })[char],
        );
    const rub = (value) =>
        new Intl.NumberFormat("ru-RU").format(Number(value) || 0) + " ₽";
    const localISO = (date = new Date()) =>
        `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    const addDays = (date, count) => {
        const copy = new Date(date);
        copy.setDate(copy.getDate() + count);
        return localISO(copy);
    };
    const nightsBetween = (start, end) =>
        Math.max(
            0,
            Math.round(
                (new Date(`${end}T12:00:00`) - new Date(`${start}T12:00:00`)) /
                    86400000,
            ),
        );
    const formatDate = (value, options = { day: "numeric", month: "long" }) =>
        value
            ? new Date(`${value}T12:00:00`).toLocaleDateString("ru-RU", options)
            : "—";
    // ——— Имитация бэкенда в localStorage (для статического хостинга, напр. GitHub Pages) ———
    const STORAGE_KEY = "alpineview_demo_db_v1";
    const DEFAULT_CONTENT = {
        offers: [
            {
                id: "offer-early",
                title: "Раннее бронирование",
                description:
                    "Скидка 15% при бронировании от 30 дней до заезда. Подходит для планирования зимних каникул без спешки.",
                badge: "−15%",
                period: "Для заездов с 10 января по 31 марта 2027 · при наличии мест",
                image: "skiing.jpg",
                active: true,
            },
            {
                id: "offer-long",
                title: "Пять ночей по цене четырёх",
                description:
                    "Останьтесь дольше и подарите себе дополнительный день в горах. Предложение действует на отдельные даты в будние дни.",
                badge: "5 = 4",
                period: "Проживание от 5 ночей · вне пиковых праздничных дат",
                image: "room-deluxe.jpg",
                active: true,
            },
            {
                id: "offer-spa",
                title: "SPA-вечер для двоих",
                description:
                    "Добавьте к проживанию сеанс в SPA-зоне и время для восстановления после активного дня.",
                badge: "Для двоих",
                period: "При бронировании от 2 ночей · по предварительной записи",
                image: "spa.jpg",
                active: true,
            },
            {
                id: "offer-winter",
                title: "Зимние каникулы в горах",
                description:
                    "Комфортное проживание, помощь с организацией трансфера и рекомендации по активностям курорта.",
                badge: "Зима 2026/27",
                period: "Сезонное предложение · стоимость по запросу",
                image: "mountain-banner.jpg",
                active: true,
            },
        ],
        events: [
            {
                id: "event-01",
                date: "2026-12-01",
                time: "18:30",
                title: "Welcome-вечер зимнего сезона",
                description:
                    "Знакомство с командой отеля, горячие напитки и идеи для зимних маршрутов.",
                place: "Лобби-лаунж",
                active: true,
            },
            {
                id: "event-02",
                date: "2026-12-05",
                time: "19:00",
                title: "Акустический вечер",
                description:
                    "Живая музыка, камерная атмосфера и специальное меню напитков.",
                place: "Ресторан ALPINE TABLE",
                active: true,
            },
            {
                id: "event-03",
                date: "2026-12-12",
                time: "10:00",
                title: "Прогулка по зимней Поляне",
                description:
                    "Неспешный маршрут по окрестностям с сопровождающим. Уровень сложности — лёгкий.",
                place: "Сбор у главного входа",
                active: true,
            },
            {
                id: "event-04",
                date: "2026-12-31",
                time: "21:00",
                title: "Новогодний вечер",
                description:
                    "Праздничный ужин, музыка и тёплая атмосфера встречи нового года. Требуется предварительная запись.",
                place: "Ресторан ALPINE TABLE",
                active: true,
            },
            {
                id: "event-05",
                date: "2027-01-02",
                time: "16:00",
                title: "Семейный зимний день",
                description:
                    "Настольные игры, горячий шоколад и небольшие активности для детей и родителей.",
                place: "Лобби-лаунж",
                active: true,
            },
            {
                id: "event-06",
                date: "2027-01-07",
                time: "17:30",
                title: "Вечер кавказских историй",
                description:
                    "Знакомство с традициями региона, локальными вкусами и историями горных поселений.",
                place: "Ресторан ALPINE TABLE",
                active: true,
            },
        ],
        settings: {
            hotelName: "ALPINE VIEW Hotel & Spa",
            phone: "+7 (862) 555-01-23",
            email: "booking@alpineview-hotel.ru",
            address: "Сочи, пгт Красная Поляна, ул. Горная, д. 12",
            roomRates: {
                standard: 6900,
                comfort: 8900,
                deluxe: 11900,
                suite: 16900,
            },
        },
    };

    function loadLocalDb() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return { bookings: [], messages: [] };
            const parsed = JSON.parse(raw);
            return {
                bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
                messages: Array.isArray(parsed.messages) ? parsed.messages : [],
            };
        } catch {
            return { bookings: [], messages: [] };
        }
    }

    function saveLocalDb(db) {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({
                    bookings: db.bookings.slice(0, 50),
                    messages: db.messages.slice(0, 50),
                }),
            );
        } catch (e) {
            console.warn("localStorage недоступен или переполнен", e);
        }
    }

    function makeLocalCode() {
        const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        let code = "AV";
        for (let i = 0; i < 6; i++)
            code += alphabet[Math.floor(Math.random() * alphabet.length)];
        return code;
    }

    function makeLocalId(prefix) {
        return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    }

    // Имитация API: /api/content, /api/bookings, /api/contact
    const api = async (url, options = {}) => {
        // Небольшая задержка, чтобы интерфейс вёл себя как с сетью
        await new Promise((r) => setTimeout(r, 180 + Math.random() * 220));

        const method = (options.method || "GET").toUpperCase();
        let body = {};
        if (options.body) {
            try {
                body =
                    typeof options.body === "string"
                        ? JSON.parse(options.body)
                        : options.body;
            } catch {
                throw new Error("Некорректные данные формы.");
            }
        }

        if (url === "/api/content" && method === "GET") {
            return {
                offers: DEFAULT_CONTENT.offers.filter(
                    (o) => o.active !== false,
                ),
                events: DEFAULT_CONTENT.events
                    .filter((e) => e.active !== false)
                    .sort((a, b) => a.date.localeCompare(b.date)),
                settings: DEFAULT_CONTENT.settings,
                generatedAt: localISO(),
            };
        }

        if (url === "/api/bookings" && method === "POST") {
            if (
                !(
                    body.consent === true ||
                    body.consent === "on" ||
                    body.consent === "true"
                )
            ) {
                throw new Error(
                    "Необходимо согласие на обработку персональных данных.",
                );
            }
            const name = String(body.name || "").trim();
            const phone = String(body.phone || "").trim();
            if (name.length < 2 || phone.replace(/\D/g, "").length < 7) {
                throw new Error("Укажите имя и корректный телефон.");
            }
            const checkIn = String(body.checkIn || "");
            const checkOut = String(body.checkOut || "");
            if (!checkIn || !checkOut || checkOut <= checkIn) {
                throw new Error("Проверьте даты заезда и выезда.");
            }
            const nights = nightsBetween(checkIn, checkOut);
            const roomType = String(body.roomType || "comfort");
            const rate = Number(
                DEFAULT_CONTENT.settings.roomRates[roomType] ||
                    fallbackRates[roomType] ||
                    8900,
            );
            const promo = String(body.promo || "")
                .trim()
                .toUpperCase();
            const discount = promo === "WINTER10" ? 0.1 : 0;
            const estimatedTotal = Math.round(rate * nights * (1 - discount));
            const code = makeLocalCode();
            const now = new Date().toISOString();
            const booking = {
                id: makeLocalId("booking"),
                code,
                name,
                phone,
                email: String(body.email || "").trim(),
                roomType,
                checkIn,
                checkOut,
                nights,
                adults: Number(body.adults) || 2,
                children: Number(body.children) || 0,
                promo: promo || null,
                estimatedTotal,
                comment: String(body.comment || "")
                    .trim()
                    .slice(0, 500),
                consent: true,
                consentAt: now,
                status: "new",
                createdAt: now,
                source: "localStorage-demo",
            };
            const db = loadLocalDb();
            db.bookings.unshift(booking);
            saveLocalDb(db);
            return {
                ok: true,
                booking: { code, estimatedTotal, nights, status: "new" },
            };
        }

        if (url === "/api/contact" && method === "POST") {
            if (
                !(
                    body.consent === true ||
                    body.consent === "on" ||
                    body.consent === "true"
                )
            ) {
                throw new Error(
                    "Необходимо согласие на обработку персональных данных.",
                );
            }
            const name = String(body.name || "").trim();
            const phone = String(body.phone || "").trim();
            const messageText = String(body.message || "").trim();
            if (
                name.length < 2 ||
                phone.replace(/\D/g, "").length < 7 ||
                messageText.length < 5
            ) {
                throw new Error("Заполните имя, телефон и сообщение.");
            }
            const code = makeLocalCode();
            const now = new Date().toISOString();
            const message = {
                id: makeLocalId("message"),
                code,
                name,
                phone,
                email: String(body.email || "").trim(),
                message: messageText.slice(0, 1500),
                consent: true,
                consentAt: now,
                read: false,
                createdAt: now,
                source: "localStorage-demo",
            };
            const db = loadLocalDb();
            db.messages.unshift(message);
            saveLocalDb(db);
            return { ok: true, message: { code } };
        }

        throw new Error("Неизвестный запрос (статический режим).");
    };
    const showToast = (message, error = false) => {
        const toast = $("#toast");
        if (!toast) return;
        toast.textContent = message;
        toast.classList.toggle("error", error);
        toast.classList.add("show");
        window.clearTimeout(showToast.timer);
        showToast.timer = window.setTimeout(
            () => toast.classList.remove("show"),
            3400,
        );
    };

    const logo = `<svg class="brand-mark" viewBox="0 0 64 48" aria-hidden="true"><path d="M3 39 21 13l9 13L40 5l21 34H3Z" fill="none" stroke="#c8a36d" stroke-width="2.3" stroke-linejoin="round"/><path d="m21 13 5 7m14-15 6 10M13 39h39" fill="none" stroke="#c8a36d" stroke-width="2" stroke-linecap="round"/></svg>`;
    const navItems = [
        ["rooms.html", "Номера", "rooms"],
        ["services.html", "Услуги", "services"],
        ["offers.html", "Акции", "offers"],
        ["winter.html", "Зима в горах", "winter"],
        ["about.html", "Об отеле", "about"],
        ["contacts.html", "Контакты", "contacts"],
    ];
    function renderHeader(page) {
        const phone = content.settings.phone || "+7 (862) 555-01-23";
        const header = $("#site-header");
        if (!header) return;
        header.innerHTML = `
      <div class="site-header">
        <div class="header-top"><div class="container"><span>Сочи · Красная Поляна · Стойка приёма работает 24/7</span><div class="top-meta"><span>Заезд с 15:00 · Выезд до 12:00</span><a href="contacts.html">Как добраться</a></div></div></div>
        <div class="container header-main">
          <a class="brand" href="index.html" aria-label="ALPINE VIEW — главная">${logo}<span class="brand-name">ALPINE VIEW<small>HOTEL & SPA</small></span></a>
          <nav class="main-nav" id="main-nav" aria-label="Главное меню">
            <a class="${page === "home" ? "active" : ""}" href="index.html">Главная</a>
            ${navItems.map(([url, label, slug]) => `<a class="${page === slug ? "active" : ""}" href="${url}">${label}</a>`).join("")}
          </nav>
          <div class="header-actions"><a class="header-phone" href="tel:${escapeHtml(phone.replace(/[^+\d]/g, ""))}">${escapeHtml(phone)}<small>Отдел бронирования</small></a><a href="booking.html" class="btn btn--small">Забронировать</a><button type="button" class="menu-toggle" id="menu-toggle" aria-label="Открыть меню" aria-expanded="false"><span></span><span></span><span></span></button></div>
        </div>
      </div>`;
        const toggle = $("#menu-toggle");
        const nav = $("#main-nav");
        toggle?.addEventListener("click", () => {
            const open = nav.classList.toggle("open");
            toggle.setAttribute("aria-expanded", String(open));
            toggle.setAttribute(
                "aria-label",
                open ? "Закрыть меню" : "Открыть меню",
            );
        });
        $$("#main-nav a").forEach((link) =>
            link.addEventListener("click", () => nav.classList.remove("open")),
        );
    }
    function renderFooter() {
        const footer = $("#site-footer");
        if (!footer) return;
        const phone = content.settings.phone || "+7 (862) 555-01-23";
        const email = content.settings.email || "booking@alpineview-hotel.ru";
        const address =
            content.settings.address ||
            "Сочи, пгт Красная Поляна, ул. Горная, д. 12";
        footer.innerHTML = `
      <section class="site-map-section" aria-labelledby="site-map-title">
        <div class="container">
          <div class="site-map-heading"><div><span class="section-kicker">Навигация по сайту</span><h2 id="site-map-title">Карта сайта</h2></div><p>Основные разделы, чтобы быстро найти нужную информацию перед поездкой.</p></div>
          <div class="site-map-grid">
            <div class="site-map-col"><h3>Отель</h3><a href="about.html">Об отеле</a><a href="rooms.html">Номера и сьюты</a><a href="services.html">Услуги и SPA</a><a href="contacts.html">Контакты и проезд</a></div>
            <div class="site-map-col"><h3>Отдых</h3><a href="offers.html">Специальные предложения</a><a href="winter.html">Зимняя программа</a><a href="services.html#restaurant">Ресторан ALPINE TABLE</a><a href="services.html#spa">SPA и бассейн</a></div>
            <div class="site-map-col"><h3>Планирование</h3><a href="booking.html">Бронирование</a><a href="rooms.html">Выбор номера</a><a href="downloads/restaurant-menu-info.pdf" download>Информация о меню · PDF</a><a href="downloads/spa-visit-guide.pdf" download>Памятка по SPA · PDF</a></div>
            <div class="site-map-col"><h3>Документы</h3><a href="privacy.html">Политика конфиденциальности</a><a href="consent.html">Согласие на обработку данных</a><a href="terms.html">Условия бронирования</a><a href="details.html">Юридические сведения</a></div>
          </div>
        </div>
      </section>
      <footer class="site-footer">
        <div class="container">
          <div class="footer-main">
            <div class="footer-brand"><a class="brand" href="index.html">${logo}<span class="brand-name" style="color:#fff">ALPINE VIEW<small style="color:#9eabb8">HOTEL & SPA</small></span></a><p>Место, где горный воздух, продуманный комфорт и тёплое гостеприимство складываются в один хороший отпуск.</p></div>
            <div class="footer-contact"><h3>Контакты</h3><a href="tel:${escapeHtml(phone.replace(/[^+\d]/g, ""))}">${escapeHtml(phone)}</a><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a><p>${escapeHtml(address)}</p><p><strong>Отель и стойка приёма:</strong> круглосуточно</p><p><strong>Отдел бронирования:</strong> ежедневно · 09:00–21:00</p></div>
          </div>
          <div class="footer-bottom"><span>© ${new Date().getFullYear()} ALPINE VIEW Hotel & Spa. Все права защищены.</span><span><a href="privacy.html">Конфиденциальность</a> · <a href="terms.html">Условия бронирования</a></span></div>
        </div>
      </footer>`;
    }
    async function loadContent() {
        try {
            content = await api("/api/content");
        } catch {
            content = {
                offers: DEFAULT_CONTENT.offers,
                events: DEFAULT_CONTENT.events,
                settings: DEFAULT_CONTENT.settings,
            };
        }
    }
    const pageHero = (title, subtitle, crumb) =>
        `<section class="page-hero"><div class="container"><div class="breadcrumbs"><a href="index.html">Главная</a><span> / </span>${escapeHtml(crumb || title)}</div><p class="eyebrow">ALPINE VIEW · КРАСНАЯ ПОЛЯНА</p><h1>${title}</h1><p>${subtitle}</p></div></section>`;
    const roomRate = (roomId) =>
        Number(content.settings.roomRates?.[roomId] || fallbackRates[roomId]);
    const roomCard = (
        room,
        compact = false,
    ) => `<article class="room-card${compact ? " room-card--home" : ""}">
      <a href="booking.html?room=${room.id}" class="room-photo"><img src="${asset(room.image)}" alt="${escapeHtml(room.name)} в отеле ALPINE VIEW" loading="lazy"><span class="room-tag">${escapeHtml(room.tag)}</span><span class="room-photo-copy"><strong>${escapeHtml(room.name)}</strong><small>${escapeHtml(room.short)}</small></span></a>
      <div class="room-card-body">
        <div class="room-specs"><span>${escapeHtml(room.area)}</span><span>${escapeHtml(room.guests)}</span></div>
        <div class="room-card-bottom"><div class="room-price"><strong>от ${rub(roomRate(room.id))}</strong><small>за номер / ночь</small></div><a class="btn btn--small" href="booking.html?room=${room.id}">${compact ? "Забронировать" : "Выбрать"}</a></div>
      </div></article>`;
    const promoCards = (offers, limit = 3) =>
        offers
            .filter((offer) => offer.active !== false)
            .slice(0, limit)
            .map(
                (offer) =>
                    `<article class="promo-card"><img src="${asset(offer.image || "mountain-banner.jpg")}" alt="${escapeHtml(offer.title)}" loading="lazy"><div class="promo-card-content"><span class="promo-badge">${escapeHtml(offer.badge || "Предложение")}</span><h3>${escapeHtml(offer.title)}</h3><p>${escapeHtml(offer.description)}</p><a class="text-link" href="offers.html">Подробнее <span>→</span></a></div></article>`,
            )
            .join("");
    const offerCards = (offers) =>
        offers
            .filter((offer) => offer.active !== false)
            .map(
                (offer) =>
                    `<article class="offer-card"><img src="${asset(offer.image || "mountain-banner.jpg")}" alt="${escapeHtml(offer.title)}" loading="lazy"><div class="offer-card-body"><span class="pill">${escapeHtml(offer.badge || "Спецпредложение")}</span><h3 style="margin-top:13px">${escapeHtml(offer.title)}</h3><p>${escapeHtml(offer.description)}</p><span class="offer-period">${escapeHtml(offer.period || "По предварительному запросу")}</span><a class="btn btn--outline btn--small" href="booking.html">Выбрать даты</a></div></article>`,
            )
            .join("");
    const eventRows = (events, limit = 5) =>
        events
            .filter((event) => event.active !== false)
            .slice(0, limit)
            .map((event) => {
                const day = String(
                    new Date(`${event.date}T12:00:00`).getDate(),
                ).padStart(2, "0");
                const month = new Date(`${event.date}T12:00:00`)
                    .toLocaleDateString("ru-RU", { month: "short" })
                    .replace(".", "");
                return `<article class="event-row"><div class="event-date"><strong>${day}</strong><small>${escapeHtml(month)}</small></div><div><h3>${escapeHtml(event.title)}</h3><p>${escapeHtml(event.description)}</p><div class="event-meta"><span>◷ ${escapeHtml(event.time || "По расписанию")}</span><span>⌖ ${escapeHtml(event.place || "Территория отеля")}</span></div></div></article>`;
            })
            .join("");

    function homePage() {
        return `
      <section class="hero"><div class="hero-image" role="img" aria-label="Современный горный отель на фоне заснеженных вершин"></div><div class="hero-ornament">mountain<br>moments</div><div class="container hero-content"><p class="eyebrow">СОЧИ · КРАСНАЯ ПОЛЯНА</p><h1>Горы ближе.<br><em>Отдых глубже.</em></h1><p class="hero-lead">Комфортный горный отель для тех, кто ценит своё время: уютные номера, SPA, ресторан и насыщенная зимняя жизнь Красной Поляны.</p><div class="hero-actions"><a class="btn" href="booking.html">Подобрать номер <span>→</span></a><div class="hero-note"><span class="dot"></span> Отдых в горах круглый год</div></div></div>
        <form class="hero-booking" id="quick-search"><div class="booking-field"><label for="quick-in">Заезд</label><input id="quick-in" name="checkIn" type="date" required></div><div class="booking-field"><label for="quick-out">Выезд</label><input id="quick-out" name="checkOut" type="date" required></div><div class="booking-field"><label for="quick-guests">Гости</label><select id="quick-guests" name="adults"><option value="1">1 гость</option><option value="2">2 гостя</option><option value="3">3 гостя</option><option value="4">4 гостя</option></select></div><button class="btn" type="submit">Найти номер <span>→</span></button></form>
      </section>
      <section class="feature-strip"><div class="container feature-grid"><div class="feature-item"><div class="feature-icon">${iconSvg("mountain")}</div><div><strong>Горный ритм</strong><small>Тропы, снег и чистый воздух</small></div></div><div class="feature-item"><div class="feature-icon">${iconSvg("bed")}</div><div><strong>Продуманный комфорт</strong><small>Номера для коротких и долгих поездок</small></div></div><div class="feature-item"><div class="feature-icon">${iconSvg("waves")}</div><div><strong>SPA и бассейн</strong><small>Восстановление после активного дня</small></div></div><div class="feature-item"><div class="feature-icon">${iconSvg("hospitality")}</div><div><strong>Гостеприимство</strong><small>Внимание к деталям и сервису</small></div></div></div></section>
      <section class="section"><div class="container"><div class="section-head"><div><span class="section-kicker">Сезонные предложения</span><h2>Повод приехать<br>уже этой зимой</h2><p>Собрали варианты отдыха для короткой поездки, долгих каникул и выходных в горах.</p></div><a class="text-link" href="offers.html">Все предложения <span>→</span></a></div><div class="promo-grid">${promoCards(content.offers, 3) || '<div class="empty-state">Скоро появятся новые предложения.</div>'}</div></div></section>
      <section class="section section--soft"><div class="container"><div class="section-head"><div><span class="section-kicker">Ваше пространство</span><h2>Номера, в которые<br>приятно возвращаться</h2><p>Спокойные природные оттенки, гостиничный комфорт и всё необходимое для восстановления после дня в горах.</p></div><a class="text-link" href="rooms.html">Посмотреть все номера <span>→</span></a></div><div class="room-grid room-grid--home">${roomData
          .slice(0, 3)
          .map((room) => roomCard(room, true))
          .join("")}</div></div></section>
      <section class="section"><div class="container split-section"><div class="split-image"><img src="${asset("lounge.jpg")}" alt="Тёплая лаунж-зона отеля" loading="lazy"><div class="image-caption">Тихие вечера, тёплый свет и время для себя</div></div><div class="split-copy"><span class="section-kicker">Атмосфера ALPINE VIEW</span><h2>Здесь отдых складывается из правильных деталей</h2><p>Мы задумали отель как комфортную базу для знакомства с Красной Поляной. Утром — завтрак и планы на день, днём — горные маршруты или склоны, вечером — бассейн, ужин и спокойный отдых.</p><ul class="check-list"><li>Удобные категории номеров для пар, семей и компаний</li><li>SPA-зона с бассейном и программами восстановления</li><li>Ресторан с локальными продуктами и сезонным меню</li><li>Помощь с трансфером, прокатом и планированием поездок</li></ul><a href="about.html" class="btn btn--dark">Больше об отеле <span>→</span></a></div></div></section>
      <section class="section section--soft"><div class="container"><div class="section-head"><div><span class="section-kicker">Зимняя афиша</span><h2>Зима с планами<br>и без спешки</h2><p>Небольшие события внутри отеля и идеи для знакомства с горным курортом.</p></div><a class="text-link" href="winter.html">Вся программа <span>→</span></a></div><div class="events-list">${eventRows(content.events, 3) || '<div class="empty-state">Программа обновляется.</div>'}</div></div></section>
      <section class="section"><div class="container"><div class="section-head"><div><span class="section-kicker">Пространства отеля</span><h2>Место для каждого<br>сценария отдыха</h2></div><a class="text-link" href="services.html">Все услуги <span>→</span></a></div><div class="gallery-grid"><a href="services.html" class="gallery-item"><img src="${asset("spa.jpg")}" alt="Крытый бассейн SPA" loading="lazy"><span>SPA и бассейн</span></a><a href="services.html" class="gallery-item"><img src="${asset("lounge.jpg")}" alt="Лаунж для отдыха" loading="lazy"><span>Лаунж-зона</span></a><a href="winter.html" class="gallery-item"><img src="${asset("skiing.jpg")}" alt="Горнолыжный отдых" loading="lazy"><span>Горные активности</span></a><a href="about.html" class="gallery-item"><img src="${asset("mountain-banner.jpg")}" alt="Панорама гор" loading="lazy"><span>Виды Красной Поляны</span></a><a href="services.html" class="gallery-item"><img src="${asset("winter-dinner.jpg")}" alt="Вечерняя атмосфера" loading="lazy"><span>Вечер в отеле</span></a></div></div></section>
      <section class="section section--cta-wrap"><div class="container"><div class="banner-cta"><span class="section-kicker">Ваш следующий отпуск</span><h2>Пусть горы станут ближе</h2><p>Выберите даты — мы поможем подобрать номер и подскажем, как сделать поездку комфортнее.</p><a href="booking.html" class="btn">Проверить даты <span>→</span></a></div></div></section>`;
    }
    function roomsPage() {
        return `${pageHero("Номера и сьюты", "От лаконичного номера для двоих до просторного сьюта для семейного отдыха. Каждая категория оформлена в едином спокойном стиле.", "Номера")}
      <section class="section"><div class="container"><div class="section-head"><div><span class="section-kicker">Проживание</span><h2>Выберите свой формат</h2><p>Указана базовая стоимость за номер в сутки. Итоговый тариф зависит от дат и состава гостей.</p></div></div><div class="room-detail-list">${roomData.map((room) => `<article class="room-detail"><div class="room-detail-image"><img src="${asset(room.image)}" alt="Интерьер категории ${escapeHtml(room.name)}" loading="lazy"></div><div class="room-detail-copy"><span class="section-kicker">${escapeHtml(room.tag)}</span><h2>${escapeHtml(room.name)}</h2><p>${escapeHtml(room.description)}</p><div class="room-specs"><span>▱ ${escapeHtml(room.area)}</span><span>♙ ${escapeHtml(room.guests)}</span><span>▤ ${escapeHtml(room.beds)}</span></div><div class="room-amenities">${room.amenities.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div><div class="room-detail-price">от ${rub(roomRate(room.id))} <small>/ номер за ночь</small></div><a class="btn" href="booking.html?room=${room.id}">Забронировать этот номер <span>→</span></a></div></article>`).join("")}</div></div></section>
      <section class="section section--soft"><div class="container split-section"><div class="split-copy"><span class="section-kicker">Включено в проживание</span><h2>Забота о комфорте — в каждой категории</h2><p>Мы придерживаемся единого стандарта оснащения и сервиса, чтобы вы могли сосредоточиться на отдыхе.</p><ul class="check-list"><li>Ежедневная уборка и смена полотенец по запросу</li><li>Высокоскоростной Wi‑Fi на всей территории</li><li>Косметические принадлежности и фен</li><li>Круглосуточная стойка приёма и размещения</li><li>Хранение багажа до заезда и после выезда</li></ul></div><div class="split-image"><img src="${asset("room-deluxe.jpg")}" alt="Номер отеля с видом на горы" loading="lazy"></div></div></section>`;
    }
    function servicesPage() {
        const services = [
            [
                "waves",
                "SPA и бассейн",
                "Крытый бассейн, сауна и зоны отдыха для восстановления после прогулок и катания.",
                "Сеанс от 2 500 ₽ / гость",
            ],
            [
                "restaurant",
                "Ресторан",
                "Завтраки, блюда европейской и кавказской кухни, сезонные продукты и вечернее меню.",
                "Завтрак от 1 500 ₽ / гость",
            ],
            [
                "car",
                "Трансфер",
                "Помогаем организовать поездку из аэропорта, железнодорожного вокзала и к подъёмникам.",
                "По предварительному запросу",
            ],
            [
                "ski",
                "Комната для снаряжения",
                "Место для хранения лыж и сноубордов, сушильные шкафы для обуви и экипировки.",
                "Для проживающих",
            ],
            [
                "family",
                "Семейный сервис",
                "Детские кроватки, стульчики в ресторане и рекомендации по семейным маршрутам.",
                "Часть опций по запросу",
            ],
            [
                "laptop",
                "Рабочее пространство",
                "Тихая зона для ноутбука, переговоров и коротких рабочих сессий между поездками.",
                "Для гостей отеля",
            ],
        ];
        return `${pageHero("Услуги и впечатления", "Всё, что помогает провести отпуск в своём ритме: восстановиться, вкусно поесть, отправиться в горы или спокойно поработать. Памятки по SPA и ресторану доступны для скачивания ниже.", "Услуги")}
      <section class="section"><div class="container"><div class="service-grid">${services.map(([icon, title, text, price]) => `<article class="service-card"><div class="service-icon">${iconSvg(icon)}</div><h3>${title}</h3><p>${text}</p><span class="service-price">${price}</span></article>`).join("")}</div></div></section>
      <section class="section section--soft"><div class="container"><div class="service-feature" id="spa"><div class="service-feature-image"><img src="${asset("spa.jpg")}" alt="Крытый бассейн SPA-зоны" loading="lazy"></div><div class="service-feature-copy"><span class="section-kicker">Время восстановиться</span><h2>SPA-зона и бассейн</h2><p>После активного дня приятно замедлиться: поплавать, прогреться в сауне и дать себе время на отдых. Доступ в SPA предоставляется по расписанию и при наличии свободных мест.</p><ul class="check-list"><li>Крытый бассейн с зоной отдыха</li><li>Сауна и душевые</li><li>Индивидуальные SPA-программы по предварительной записи</li></ul><a href="downloads/spa-visit-guide.pdf" class="btn btn--dark" download>Скачать памятку по SPA <span>↓</span></a><p class="download-note">Файл содержит информацию о доступе и порядке посещения. Точные часы сеансов зависят от расписания на дату проживания.</p></div></div><div class="service-feature" id="restaurant"><div class="service-feature-image"><img src="${asset("winter-dinner.jpg")}" alt="Вечерняя ресторанная атмосфера" loading="lazy"></div><div class="service-feature-copy"><span class="section-kicker">Вкус горного отдыха</span><h2>Ресторан ALPINE TABLE</h2><p>Завтраки в формате шведского стола, сезонные блюда, локальные сыры и уютная атмосфера для семейных ужинов. Меню адаптируется под сезон.</p><ul class="check-list"><li>Завтрак ежедневно с 07:30 до 10:30</li><li>Основное меню с 12:00 до 23:00</li><li>Детские позиции и блюда по запросу</li></ul><a href="downloads/restaurant-menu-info.pdf" class="btn btn--dark" download>Скачать информацию о меню <span>↓</span></a><p class="download-note">Файл можно сохранить на устройство. Состав и цены сезонных блюд могут меняться.</p></div></div></div></section>`;
    }
    function offersPage() {
        return `${pageHero("Акции и предложения", "Специальные тарифы для тех, кто планирует поездку заранее, остаётся подольше или хочет добавить к отдыху немного заботы о себе.", "Акции")}
      <section class="section"><div class="container"><div class="section-head"><div><span class="section-kicker">Выгоднее вместе</span><h2>Выберите предложение</h2><p>Условия, доступность и точную стоимость подтвердит отдел бронирования при оформлении заявки.</p></div></div><div class="offer-grid">${offerCards(content.offers) || '<div class="empty-state">Акции скоро появятся.</div>'}</div><div class="location-card promo-code-card"><div><h3>Промокод для прямого бронирования: WINTER10</h3><p>Введите код в форме бронирования — предварительный расчёт покажет скидку 10%. Применение промокода подтвердит администратор.</p><a class="text-link promo-booking-link" href="booking.html?promo=WINTER10"><span class="promo-link-label">Перейти к бронированию</span><span class="promo-link-arrow" aria-hidden="true">→</span></a></div><button class="btn" type="button" data-copy-code="WINTER10">Скопировать код</button></div></div></section>`;
    }
    function winterPage() {
        return `${pageHero("Зима в Красной Поляне", "Снег, горные маршруты, уютные вечера и небольшие события в отеле. Составьте свой сценарий зимнего отдыха.", "Зимняя программа")}
      <section class="section"><div class="container split-section"><div class="split-image"><img src="${asset("skiing.jpg")}" alt="Горнолыжный отдых в Красной Поляне" loading="lazy"></div><div class="split-copy"><span class="section-kicker">Сезон 2026 / 2027</span><h2>День на склоне.<br>Вечер в тепле.</h2><p>Красная Поляна объединяет горные активности, прогулки, гастрономию и атмосферу курортного посёлка. После насыщенного дня возвращайтесь в номер, бассейн или ресторан.</p><ul class="check-list"><li>Помощь с подбором проката и инструктора</li><li>Информация о работе подъёмников и трасс</li><li>Комната хранения и сушки экипировки</li><li>Идеи для прогулок и поездок без лыж</li></ul><a class="btn btn--dark" href="https://krasnayapolyanaresort.ru/" target="_blank" rel="noopener">Официальный сайт курорта ↗</a></div></div></section>
      <section class="section section--soft"><div class="container"><div class="section-head"><div><span class="section-kicker">Афиша отеля</span><h2>События зимнего сезона</h2><p>Небольшие встречи, музыка и семейные активности. Для участия в отдельных событиях требуется предварительная запись.</p></div></div><div class="events-list">${eventRows(content.events, 20) || '<div class="empty-state">Программа будет опубликована дополнительно.</div>'}</div><p class="muted-note" style="margin-top:18px">Программа отеля на сезон 2026/27 является плановой: даты, время и формат мероприятий могут корректироваться. Состояние трасс, подъёмников и афишу курорта проверяйте на официальном сайте.</p></div></section>
      <section class="section"><div class="container"><div class="banner-cta"><span class="section-kicker">Планируйте каникулы</span><h2>Забронируйте зимние даты заранее</h2><p>Оставьте заявку, и администратор свяжется с вами для уточнения доступности и деталей поездки.</p><a class="btn" href="booking.html">Подобрать номер</a></div></div></section>`;
    }
    function aboutPage() {
        return `${pageHero("Отель для отдыха в горах", "ALPINE VIEW — концепция современного гостиничного комплекса в Красной Поляне с вниманием к комфорту, природе и деталям.", "Об отеле")}
      <section class="section"><div class="container split-section"><div class="split-image"><img src="${asset("hero-hotel.jpg")}" alt="Современный отель в окружении заснеженных гор" loading="lazy"><div class="image-caption">Красная Поляна · Сочи · Кавказские горы</div></div><div class="split-copy"><span class="section-kicker">Наша философия</span><h2>Гостеприимство, которое чувствуется</h2><p>Мы представляем ALPINE VIEW как место, где одинаково комфортно провести активные выходные, семейные каникулы или несколько спокойных дней вдали от городского ритма.</p><p>В основе концепции — понятный сервис, функциональные номера, качественная кухня и пространство для восстановления. Никакой спешки: только вы, горы и время на то, что действительно важно.</p><ul class="check-list"><li>Единый стиль интерьеров и понятная навигация</li><li>Сервис для гостей с разными сценариями поездки</li><li>Сезонные активности и партнёрские впечатления</li></ul></div></div></section>
      <section class="section section--soft"><div class="container"><div class="section-head"><div><span class="section-kicker">Место и окружение</span><h2>Красная Поляна — больше, чем зима</h2><p>Горный курорт интересен в любое время года: зимой — катание и снег, в тёплый сезон — пешие маршруты, водопады, смотровые площадки и прогулки по долине.</p></div></div><div class="about-stats"><div class="about-stat"><strong>540 м</strong><span>нижняя курортная зона Красной Поляны</span></div><div class="about-stat"><strong>2 375 м</strong><span>высота вершины Чёрная Пирамида на курорте</span></div><div class="about-stat"><strong>365</strong><span>дней для новых впечатлений</span></div></div><div class="location-card"><div><h3>Откройте курорт</h3><p>Актуальная информация о подъёмниках, трассах, инфраструктуре и событиях публикуется на официальном сайте курорта Красная Поляна.</p></div><a class="btn btn--outline" href="https://krasnayapolyanaresort.ru/" target="_blank" rel="noopener">Перейти на сайт ↗</a></div></div></section>`;
    }
    function contactsPage() {
        const phone = content.settings.phone || "+7 (862) 555-01-23";
        const email = content.settings.email || "booking@alpineview-hotel.ru";
        const address =
            content.settings.address ||
            "Сочи, пгт Красная Поляна, ул. Горная, д. 12";
        return `${pageHero("Контакты и проезд", "Свяжитесь с отделом бронирования — поможем выбрать номер, уточнить детали проживания и спланировать дорогу.", "Контакты")}
      <section class="section"><div class="container contact-grid"><aside class="contact-panel"><span class="section-kicker">ALPINE VIEW HOTEL & SPA</span><h2>Будем рады помочь</h2><p>Отвечаем на вопросы по бронированию, размещению и дополнительным услугам.</p><div class="contact-info"><div class="contact-info-item"><div class="contact-info-icon">${iconSvg("map-pin")}</div><div><small>Расположение</small><strong>${escapeHtml(address)}</strong></div></div><div class="contact-info-item"><div class="contact-info-icon">☎</div><div><small>Отдел бронирования</small><strong><a href="tel:${escapeHtml(phone.replace(/[^+\d]/g, ""))}">${escapeHtml(phone)}</a></strong></div></div><div class="contact-info-item"><div class="contact-info-icon">✉</div><div><small>Электронная почта</small><strong><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></strong></div></div><div class="contact-info-item"><div class="contact-info-icon">◷</div><div><small>Стойка приёма и размещения</small><strong>Круглосуточно · 24/7</strong></div></div><div class="contact-info-item"><div class="contact-info-icon">◷</div><div><small>Отдел бронирования</small><strong>Ежедневно · 09:00–21:00</strong></div></div></div></aside>
        <div class="contact-form-card"><h2>Напишите нам</h2><p>Оставьте контакты и коротко опишите ваш вопрос — мы вернёмся с ответом.</p><form id="contact-form"><div class="form-grid"><div class="form-field"><label for="contact-name">Ваше имя *</label><input id="contact-name" name="name" autocomplete="name" required maxlength="80" placeholder="Как к вам обращаться"></div><div class="form-field"><label for="contact-phone">Телефон *</label><input id="contact-phone" name="phone" type="tel" autocomplete="tel" required maxlength="30" placeholder="+7 ___ ___-__-__"></div><div class="form-field full"><label for="contact-email">Электронная почта</label><input id="contact-email" name="email" type="email" autocomplete="email" maxlength="120" placeholder="name@example.com"></div><div class="form-field full"><label for="contact-message">Сообщение *</label><textarea id="contact-message" name="message" required maxlength="1500" placeholder="Чем можем помочь?"></textarea></div></div><label class="form-check"><input type="checkbox" name="consent" required><span>Даю согласие на обработку персональных данных на условиях <a href="consent.html" target="_blank" rel="noopener">отдельного согласия</a>.</span></label><p class="form-legal-note">Порядок обработки данных описан в <a href="privacy.html">политике конфиденциальности</a>.</p><div class="form-alert" id="contact-error"></div><button class="btn" type="submit">Отправить сообщение <span>→</span></button><div class="form-success" id="contact-success"></div></form></div></div>
      <div class="container" style="margin-top:26px"><div class="location-card"><div><h3>Как добраться</h3><p>Для построения маршрута используйте актуальную навигацию до посёлка Красная Поляна. Точный адрес комплекса необходимо подтвердить перед публикацией сайта.</p></div><a class="btn btn--outline" href="https://yandex.ru/maps/?text=${encodeURIComponent("Красная Поляна, Сочи")}" target="_blank" rel="noopener">Открыть карту ↗</a></div></div></section>`;
    }
    function bookingPage() {
        const params = new URLSearchParams(location.search);
        const selectedRoom =
            roomData.find((r) => r.id === params.get("room"))?.id || "comfort";
        const selectedAdults = Math.min(
            4,
            Math.max(1, Number(params.get("adults") || 2)),
        );
        const promoCode = params.get("promo") || "";
        const checkIn =
            params.get("checkIn") ||
            params.get("checkin") ||
            addDays(new Date(), 7);
        const checkOut =
            params.get("checkOut") ||
            params.get("checkout") ||
            addDays(new Date(), 9);
        return `${pageHero("Бронирование номера", "Укажите даты и состав гостей — мы рассчитаем ориентировочную стоимость и отправим заявку в отдел бронирования.", "Бронирование")}
      <section class="section"><div class="container"><div class="booking-intro"><span class="section-kicker">Планируйте поездку</span><h2>Пара деталей — и мы на связи</h2><p>Заявка не является автоматическим подтверждением брони. Администратор проверит наличие номеров, уточнит тариф и свяжется с вами для подтверждения.</p></div><div class="booking-layout"><form class="form-card" id="booking-form"><h2>Данные поездки</h2><p>Поля со звёздочкой обязательны для заполнения.</p><div class="form-grid">
        <div class="form-field"><label for="check-in">Заезд *</label><input type="date" id="check-in" name="checkIn" required value="${escapeHtml(checkIn)}"></div>
        <div class="form-field"><label for="check-out">Выезд *</label><input type="date" id="check-out" name="checkOut" required value="${escapeHtml(checkOut)}"></div>
        <div class="form-field"><label for="adults">Взрослые *</label><select id="adults" name="adults"><option value="1" ${selectedAdults === 1 ? "selected" : ""}>1 взрослый</option><option value="2" ${selectedAdults === 2 ? "selected" : ""}>2 взрослых</option><option value="3" ${selectedAdults === 3 ? "selected" : ""}>3 взрослых</option><option value="4" ${selectedAdults === 4 ? "selected" : ""}>4 взрослых</option></select></div>
        <div class="form-field"><label for="children">Дети</label><select id="children" name="children"><option value="0">Без детей</option><option value="1">1 ребёнок</option><option value="2">2 ребёнка</option></select></div>
        <div class="form-field full"><label for="room-type">Категория номера *</label><select id="room-type" name="roomType">${roomData.map((room) => `<option value="${room.id}" ${room.id === selectedRoom ? "selected" : ""}>${escapeHtml(room.name)} · от ${rub(roomRate(room.id))} / ночь</option>`).join("")}</select></div>
        <div class="form-field"><label for="guest-name">Имя и фамилия *</label><input id="guest-name" name="name" required maxlength="100" autocomplete="name" placeholder="Иван Иванов"></div>
        <div class="form-field"><label for="guest-phone">Телефон *</label><input id="guest-phone" name="phone" type="tel" required maxlength="30" autocomplete="tel" placeholder="+7 ___ ___-__-__"></div>
        <div class="form-field full"><label for="guest-email">Электронная почта</label><input id="guest-email" name="email" type="email" maxlength="120" autocomplete="email" placeholder="name@example.com"></div>
        <div class="form-field"><label for="promo-code">Промокод</label><input id="promo-code" name="promoCode" maxlength="24" value="${escapeHtml(promoCode)}" placeholder="Есть промокод?"></div>
        <div class="form-field"><label for="arrival-time">Ориентировочное время заезда</label><select id="arrival-time" name="arrivalTime"><option value="Не указано">Не указано</option><option>До 15:00</option><option>15:00–18:00</option><option>18:00–22:00</option><option>После 22:00</option></select></div>
        <div class="form-field full"><label for="booking-comment">Пожелания к проживанию</label><textarea id="booking-comment" name="comment" maxlength="1000" placeholder="Например: детская кроватка, вид на горы, ранний заезд…"></textarea></div>
      </div><label class="form-check"><input type="checkbox" name="consent" required><span>Даю согласие на обработку персональных данных на условиях <a href="consent.html" target="_blank" rel="noopener">отдельного согласия</a>.</span></label><p class="form-legal-note">С порядком обработки данных можно ознакомиться в <a href="privacy.html">политике конфиденциальности</a>.</p><div class="form-alert" id="booking-error"></div><button class="btn" type="submit">Отправить заявку <span>→</span></button><div class="form-success" id="booking-success"></div></form>
      <aside class="booking-summary"><h3>Ваше проживание</h3><div class="summary-row"><span>Категория</span><strong id="summary-room">Комфорт</strong></div><div class="summary-row"><span>Период</span><strong id="summary-dates">—</strong></div><div class="summary-row"><span>Ночей</span><strong id="summary-nights">2</strong></div><div class="summary-row"><span>Гостей</span><strong id="summary-guests">2 взрослых</strong></div><div class="summary-row"><span>Тариф за ночь</span><strong id="summary-rate">—</strong></div><div class="summary-row"><span>Скидка по промокоду</span><strong id="summary-discount">—</strong></div><div class="summary-total"><span>Ориентировочно</span><strong id="summary-total">—</strong></div><p>Расчёт предварительный. Итоговая стоимость и наличие номера подтверждаются администратором. Оплата на сайте не принимается.</p></aside></div></div></section>`;
    }
    function privacyPage() {
        return `${pageHero("Политика конфиденциальности", "Как ALPINE VIEW Hotel & Spa обрабатывает и защищает персональные данные гостей и посетителей сайта.", "Документы")}
      <section class="section"><div class="container prose legal-document">
        <p><strong>Редакция от 30 ноября 2026 года.</strong></p>
        <p>Настоящая Политика определяет порядок обработки и защиты персональных данных пользователей сайта ALPINE VIEW Hotel & Spa. Оператором является <strong>Общество с ограниченной ответственностью «АЛЬПИН ВЬЮ ОТЕЛЬ»</strong>, ИНН 2367012340, ОГРН 1262300012347, адрес: 354392, Краснодарский край, г. Сочи, пгт Красная Поляна, ул. Горная, д. 12, офис 3 (далее — Оператор).</p>
        <h2>1. Область действия</h2>
        <p>Политика распространяется на сведения, которые пользователь предоставляет через формы бронирования и обратной связи, а также на техническую информацию, необходимую для работы сайта и защиты его сервисов. Политика не регулирует обработку данных на внешних ресурсах, доступных по ссылкам с сайта.</p>
        <h2>2. Состав персональных данных</h2>
        <ul><li>при бронировании: имя и фамилия, номер телефона, адрес электронной почты, даты заезда и выезда, выбранная категория номера, количество взрослых и детей, промокод, время прибытия и комментарий к заявке;</li><li>при обращении: имя, телефон, электронная почта и содержание сообщения;</li><li>технические сведения: IP-адрес, дата и время обращения, тип браузера, сведения о сессии и события безопасности, необходимые для предотвращения злоупотреблений.</li></ul>
        <p>Сайт не запрашивает специальные категории персональных данных и биометрические данные. Пользователю не следует направлять через формы сведения о здоровье, политических взглядах, религиозных убеждениях и иные чувствительные данные.</p>
        <h2>3. Цели и основания обработки</h2>
        <ul><li>приём и обработка заявки на размещение, проверка доступности, расчёт стоимости и связь с гостем;</li><li>ответ на вопросы, обработка обращений и направление информации по запросу пользователя;</li><li>подготовка и исполнение договора гостиничного обслуживания;</li><li>соблюдение требований законодательства Российской Федерации;</li><li>обеспечение информационной безопасности, работоспособности сайта и предотвращение мошеннических действий.</li></ul>
        <p>Обработка осуществляется на основании согласия пользователя, необходимости совершения действий по его запросу до заключения договора, исполнения договора либо выполнения возложенных на Оператора обязанностей — в зависимости от конкретной цели.</p>
        <h2>4. Операции с персональными данными</h2>
        <p>Оператор осуществляет сбор, запись, систематизацию, накопление, хранение, уточнение, использование, извлечение, блокирование, удаление и уничтожение данных. Доступ предоставляется сотрудникам, которым сведения необходимы для обработки заявки и организации проживания. Такие сотрудники обязаны соблюдать конфиденциальность и правила информационной безопасности.</p>
        <h2>5. Хранение и защита</h2>
        <p>Заявки и обращения хранятся в информационной системе сайта на серверной инфраструктуре, размещённой на территории Российской Федерации. Для защиты информации применяются разграничение доступа, защищённая авторизация административной части, резервное копирование и контроль технических событий.</p>
        <p>Заявки, по которым договор не был заключён, хранятся не более трёх лет с даты последнего взаимодействия. Документы и сведения, связанные с заключённым договором и бухгалтерским учётом, хранятся в сроки, установленные законодательством Российской Федерации. По достижении цели обработки данные удаляются или обезличиваются, если дальнейшее хранение не требуется по закону.</p>
        <h2>6. Передача третьим лицам</h2>
        <p>Оператор не продаёт персональные данные и не передаёт их третьим лицам для самостоятельных рекламных целей. Передача возможна в объёме, необходимом для исполнения договора или требований закона, а также лицам, обеспечивающим техническую работу сайта, при наличии надлежащего правового основания и обязательств о конфиденциальности. В публичной версии сайта не используются сторонние рекламные пиксели и сервисы поведенческой аналитики.</p>
        <h2>7. Права пользователя</h2>
        <p>Пользователь вправе запросить сведения об обработке своих персональных данных, потребовать их уточнения, блокирования или удаления при наличии законных оснований, а также отозвать согласие. Обращение можно направить на электронную почту <a href="mailto:privacy@alpineview-hotel.ru">privacy@alpineview-hotel.ru</a> либо по почтовому адресу Оператора. Для защиты данных Оператор вправе проверить полномочия заявителя.</p>
        <h2>8. Файлы cookie и технические данные</h2>
        <p>Для работы административной авторизации используется техническая сессионная cookie. Она необходима для безопасного входа в служебную часть сайта и не применяется для рекламного профилирования. Сервер может сохранять технические журналы событий, необходимые для диагностики и защиты сайта.</p>
        <h2>9. Изменение Политики</h2>
        <p>Оператор вправе обновлять Политику при изменении законодательства, состава сервисов или порядка обработки данных. Актуальная редакция размещается на этой странице и применяется с даты публикации.</p>
        <h2>10. Контакты Оператора</h2>
        <p>ООО «АЛЬПИН ВЬЮ ОТЕЛЬ», 354392, Краснодарский край, г. Сочи, пгт Красная Поляна, ул. Горная, д. 12, офис 3. По вопросам персональных данных: <a href="mailto:privacy@alpineview-hotel.ru">privacy@alpineview-hotel.ru</a>. Телефон: <a href="tel:+78625550123">+7 (862) 555-01-23</a>.</p>
      </div></section>`;
    }
    function termsPage() {
        return `${pageHero("Условия бронирования", "Правила оформления заявки, подтверждения проживания, оплаты, изменения и отмены бронирования.", "Документы")}
      <section class="section"><div class="container prose legal-document">
        <p><strong>Редакция от 30 ноября 2026 года.</strong> Исполнитель: ООО «АЛЬПИН ВЬЮ ОТЕЛЬ», ИНН 2367012340, ОГРН 1262300012347, адрес: 354392, Краснодарский край, г. Сочи, пгт Красная Поляна, ул. Горная, д. 12, офис 3.</p>
        <h2>1. Оформление заявки и подтверждение</h2>
        <p>Заявка на сайте является запросом на бронирование. После её получения отдел бронирования проверяет наличие номера, уточняет состав гостей и направляет подтверждение с итоговой стоимостью и способом оплаты. Бронирование считается подтверждённым после получения гостем письменного подтверждения и внесения предоплаты в установленный срок.</p>
        <h2>2. Стоимость и состав тарифа</h2>
        <p>Стоимость указывается в российских рублях за номер за одну ночь. Тариф зависит от дат проживания, категории номера, количества гостей, продолжительности поездки и действующих предложений. Базовые предложения сайта начинаются от 6 900 ₽ за ночь. Итоговая стоимость фиксируется в подтверждении бронирования.</p>
        <p>В стандартный тариф входят проживание, уборка номера, доступ к Wi‑Fi и пользование камерой хранения багажа. Завтрак, SPA-программы, трансфер и другие дополнительные услуги включаются только в том случае, если они прямо указаны в выбранном тарифе или подтверждении бронирования.</p>
        <h2>3. Оплата</h2>
        <p>Для подтверждения стандартного бронирования требуется предоплата в размере 20% от стоимости проживания в течение 24 часов после получения подтверждения. Оставшаяся сумма оплачивается при заезде. Платёжные реквизиты или защищённая ссылка направляются отделом бронирования индивидуально. Онлайн-оплата непосредственно на сайте не производится.</p>
        <h2>4. Заезд и выезд</h2>
        <p>Время заезда — с 15:00, время выезда — до 12:00. Ранний заезд и поздний выезд предоставляются при наличии свободных номеров и предварительном согласовании. При продлении проживания до четырёх часов взимается 50% стоимости суток, более длительное продление рассчитывается как дополнительные сутки.</p>
        <h2>5. Изменение и отмена бронирования</h2>
        <ul><li>при отмене за семь и более суток до заезда предоплата возвращается полностью;</li><li>при отмене от семи до трёх суток до заезда удерживается стоимость первых суток;</li><li>при отмене менее чем за 72 часа до заезда или при незаезде удерживается стоимость первых суток;</li><li>для невозвратных и специальных тарифов действуют условия, указанные в предложении и подтверждении бронирования.</li></ul>
        <p>Изменение дат возможно по согласованию с отделом бронирования при наличии свободных номеров. Если новые даты относятся к иному тарифному периоду, стоимость проживания пересчитывается.</p>
        <h2>6. Размещение гостей</h2>
        <p>При заселении совершеннолетние гости предъявляют документы, удостоверяющие личность. Дети размещаются вместе с родителями или законными представителями; для заселения могут потребоваться документы ребёнка и подтверждение полномочий сопровождающего лица. Дети до шести лет размещаются без отдельного спального места бесплатно. Дополнительное место предоставляется по предварительному запросу и при наличии возможности.</p>
        <p>Размещение с домашними животными в отеле не предусмотрено. Курение, включая электронные устройства, в номерах и закрытых общественных помещениях запрещено.</p>
        <h2>7. Дополнительные услуги</h2>
        <p>Посещение SPA и бассейна, услуги ресторана, трансфер и участие в мероприятиях предоставляются по расписанию и при наличии свободных мест. Стоимость и условия дополнительных услуг сообщаются при бронировании или размещаются в соответствующем разделе сайта.</p>
        <h2>8. Обращения и претензии</h2>
        <p>По вопросам бронирования и проживания можно обратиться по телефону +7 (862) 555-01-23 или по электронной почте <a href="mailto:booking@alpineview-hotel.ru">booking@alpineview-hotel.ru</a>. Почтовый адрес для официальных обращений: 354392, Краснодарский край, г. Сочи, пгт Красная Поляна, ул. Горная, д. 12, офис 3.</p>
        <h2>9. Заключительные положения</h2>
        <p>Условия применяются к бронированиям, оформленным после публикации текущей редакции. Индивидуальные условия тарифа, подтверждённые в письменной форме, имеют приоритет в части, не противоречащей обязательным требованиям законодательства Российской Федерации.</p>
      </div></section>`;
    }
    function consentPage() {
        return `${pageHero("Согласие на обработку персональных данных", "Отдельное согласие на обработку сведений, необходимых для бронирования и ответа на обращения.", "Документы")}
      <section class="section"><div class="container prose legal-document">
        <p><strong>Редакция от 30 ноября 2026 года.</strong></p>
        <p>Я, пользователь сайта ALPINE VIEW Hotel & Spa, действуя свободно, своей волей и в своём интересе, даю ООО «АЛЬПИН ВЬЮ ОТЕЛЬ», ИНН 2367012340, ОГРН 1262300012347, адрес: 354392, Краснодарский край, г. Сочи, пгт Красная Поляна, ул. Горная, д. 12, офис 3 (далее — Оператор), согласие на обработку моих персональных данных на условиях настоящего документа.</p>
        <h2>1. Цели обработки</h2>
        <ul><li>приём, рассмотрение и сопровождение заявки на бронирование;</li><li>проверка доступности номера и расчёт предварительной стоимости проживания;</li><li>связь со мной для уточнения деталей поездки и направления подтверждения;</li><li>обработка сообщения, отправленного через форму обратной связи.</li></ul>
        <h2>2. Перечень персональных данных</h2>
        <p>Согласие распространяется на имя и фамилию, номер телефона, адрес электронной почты, даты заезда и выезда, категорию номера, количество взрослых и детей, промокод, предполагаемое время прибытия, комментарии к бронированию и содержание обращения. Также могут обрабатываться технические сведения о сессии и доставке формы, необходимые для защиты сайта.</p>
        <h2>3. Действия с персональными данными</h2>
        <p>Оператор вправе осуществлять сбор, запись, систематизацию, накопление, хранение, уточнение, извлечение, использование, блокирование, удаление и уничтожение данных. Передача допускается только в случаях, предусмотренных законодательством, либо лицам, обеспечивающим выполнение порученных Оператором технических операций при условии соблюдения конфиденциальности.</p>
        <h2>4. Срок действия и отзыв согласия</h2>
        <p>Согласие действует до достижения целей обработки, истечения установленного срока хранения или получения отзыва — в зависимости от того, какое событие наступит раньше, если дальнейшая обработка не требуется по закону или договору. Отозвать согласие можно письмом на <a href="mailto:privacy@alpineview-hotel.ru">privacy@alpineview-hotel.ru</a> либо почтовым отправлением по адресу: 354392, Краснодарский край, г. Сочи, пгт Красная Поляна, ул. Горная, д. 12, офис 3.</p>
        <h2>5. Порядок предоставления согласия</h2>
        <p>Согласие предоставляется отдельно от иных документов путём установки самостоятельного флажка в форме бронирования или обратной связи и последующей отправки формы. Факт предоставления согласия, дата и время фиксируются вместе с соответствующей заявкой.</p>
        <p>Настоящее согласие не распространяется на рекламные рассылки, публикацию персональных данных или их использование для целей, не указанных в настоящем документе.</p>
      </div></section>`;
    }
    function detailsPage() {
        return `${pageHero("Юридические сведения", "Регистрационные данные исполнителя гостиничных услуг и контакты ALPINE VIEW Hotel & Spa.", "Документы")}
      <section class="section"><div class="container prose legal-document">
        <h2>1. Исполнитель гостиничных услуг</h2>
        <ul><li>Полное наименование: <strong>Общество с ограниченной ответственностью «АЛЬПИН ВЬЮ ОТЕЛЬ»</strong></li><li>Сокращённое наименование: ООО «АЛЬПИН ВЬЮ ОТЕЛЬ»</li><li>ИНН: 2367012340</li><li>КПП: 236701001</li><li>ОГРН: 1262300012347</li><li>ОКПО: 12345678</li><li>Генеральный директор: Иванов Алексей Сергеевич</li><li>Юридический адрес: 354392, Краснодарский край, г. Сочи, пгт Красная Поляна, ул. Горная, д. 12, офис 3</li><li>Почтовый адрес: 354392, Краснодарский край, г. Сочи, пгт Красная Поляна, ул. Горная, д. 12, офис 3</li></ul>
        <h2>2. Объект размещения</h2>
        <ul><li>Наименование: ALPINE VIEW Hotel & Spa</li><li>Адрес: 354392, Краснодарский край, г. Сочи, пгт Красная Поляна, ул. Горная, д. 12</li><li>Категория: гостиница категории «четыре звезды»</li><li>Реестровый номер средства размещения: С232026001234</li><li>Официальный сайт: alpineview-hotel.ru</li></ul>
        <h2>3. Контактная информация</h2>
        <ul><li>Телефон: <a href="tel:+78625550123">+7 (862) 555-01-23</a></li><li>Бронирование: <a href="mailto:booking@alpineview-hotel.ru">booking@alpineview-hotel.ru</a></li><li>Персональные данные: <a href="mailto:privacy@alpineview-hotel.ru">privacy@alpineview-hotel.ru</a></li><li>Обращения и претензии: <a href="mailto:office@alpineview-hotel.ru">office@alpineview-hotel.ru</a></li><li>Стойка приёма и размещения: круглосуточно</li><li>Отдел бронирования: ежедневно с 09:00 до 21:00</li></ul>
        <h2>4. Сведения о сайте</h2>
        <ul><li>Оператор сайта: ООО «АЛЬПИН ВЬЮ ОТЕЛЬ»</li><li>Домен: alpineview-hotel.ru</li><li>Серверная инфраструктура: территория Российской Федерации</li><li>Сторонние рекламные системы и сервисы поведенческой аналитики: не используются</li></ul>
        <h2>5. Банковские реквизиты</h2>
        <p>Банковские реквизиты для оплаты подтверждённого бронирования указываются в индивидуальном счёте, который направляет отдел бронирования. Перед оплатой рекомендуется сверить получателя платежа с наименованием Исполнителя, указанным в настоящем разделе.</p>
      </div></section>`;
    }

    function initPromoCodeCopy() {
        $$("[data-copy-code]").forEach((button) =>
            button.addEventListener("click", async () => {
                const code = button.dataset.copyCode || "";
                try {
                    if (navigator.clipboard && window.isSecureContext) {
                        await navigator.clipboard.writeText(code);
                        showToast(`Промокод ${code} скопирован.`);
                    } else {
                        showToast(`Промокод: ${code}. Скопируйте его вручную.`);
                    }
                } catch {
                    showToast(`Промокод: ${code}. Скопируйте его вручную.`);
                }
            }),
        );
    }
    function initQuickSearch() {
        const form = $("#quick-search");
        if (!form) return;
        const checkIn = $("#quick-in");
        const checkOut = $("#quick-out");
        checkIn.min = localISO();
        checkIn.value = addDays(new Date(), 7);
        checkOut.min = addDays(new Date(), 1);
        checkOut.value = addDays(new Date(), 9);
        checkIn.addEventListener("change", () => {
            const next = addDays(new Date(`${checkIn.value}T12:00:00`), 1);
            checkOut.min = next;
            if (!checkOut.value || checkOut.value <= checkIn.value)
                checkOut.value = next;
        });
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            if (checkOut.value <= checkIn.value)
                return showToast(
                    "Дата выезда должна быть позже даты заезда.",
                    true,
                );
            const params = new URLSearchParams({
                checkIn: checkIn.value,
                checkOut: checkOut.value,
                adults: $("#quick-guests").value,
            });
            location.href = `booking.html?${params}`;
        });
    }
    function initBookingForm() {
        const form = $("#booking-form");
        if (!form) return;
        const inputIn = $("#check-in");
        const inputOut = $("#check-out");
        const roomInput = $("#room-type");
        const adultsInput = $("#adults");
        const childrenInput = $("#children");
        const promoInput = $("#promo-code");
        inputIn.min = localISO();
        inputOut.min = addDays(new Date(`${inputIn.value}T12:00:00`), 1);
        if (!inputOut.value || inputOut.value <= inputIn.value)
            inputOut.value = inputOut.min;
        inputIn.addEventListener("change", () => {
            inputOut.min = addDays(new Date(`${inputIn.value}T12:00:00`), 1);
            if (inputOut.value <= inputIn.value) inputOut.value = inputOut.min;
            updateSummary();
        });
        [inputOut, roomInput, adultsInput, childrenInput, promoInput].forEach(
            (el) => el.addEventListener("change", updateSummary),
        );
        promoInput.addEventListener("input", updateSummary);
        function updateSummary() {
            const room =
                roomData.find((item) => item.id === roomInput.value) ||
                roomData[1];
            const nights = nightsBetween(inputIn.value, inputOut.value);
            const rate = roomRate(room.id);
            const code = promoInput.value.trim().toUpperCase();
            const discount = code === "WINTER10" ? 0.1 : 0;
            const total = Math.round(rate * nights * (1 - discount));
            $("#summary-room").textContent = room.name;
            $("#summary-dates").textContent =
                `${formatDate(inputIn.value, { day: "numeric", month: "short" })} — ${formatDate(inputOut.value, { day: "numeric", month: "short" })}`;
            $("#summary-nights").textContent = nights;
            $("#summary-guests").textContent =
                `${adultsInput.value} взрослых${Number(childrenInput.value) ? ` + ${childrenInput.value} детей` : ""}`;
            $("#summary-rate").textContent = rub(rate);
            $("#summary-discount").textContent = discount ? "10%" : "—";
            $("#summary-total").textContent = nights ? rub(total) : "—";
        }
        updateSummary();
        form.addEventListener("submit", async (event) => {
            event.preventDefault();
            const alert = $("#booking-error");
            const success = $("#booking-success");
            alert.classList.remove("visible");
            success.classList.remove("visible");
            if (inputOut.value <= inputIn.value) {
                alert.textContent =
                    "Дата выезда должна быть позже даты заезда.";
                alert.classList.add("visible");
                return;
            }
            const data = Object.fromEntries(new FormData(form).entries());
            data.consent = form.elements.consent.checked;
            const submit = $('button[type="submit"]', form);
            submit.disabled = true;
            submit.textContent = "Отправляем…";
            try {
                const result = await api("/api/bookings", {
                    method: "POST",
                    body: JSON.stringify(data),
                });
                success.innerHTML = `<strong>Заявка ${escapeHtml(result.booking.code)} принята.</strong><br>Мы сохранили запрос и свяжемся с вами для подтверждения номера и итоговой стоимости.`;
                success.classList.add("visible");
                form.reset();
                inputIn.value = addDays(new Date(), 7);
                inputOut.value = addDays(new Date(), 9);
                roomInput.value = "comfort";
                updateSummary();
                success.scrollIntoView({ behavior: "smooth", block: "center" });
            } catch (error) {
                alert.textContent = error.message;
                alert.classList.add("visible");
            } finally {
                submit.disabled = false;
                submit.innerHTML = "Отправить заявку <span>→</span>";
            }
        });
    }
    function initContactForm() {
        const form = $("#contact-form");
        if (!form) return;
        form.addEventListener("submit", async (event) => {
            event.preventDefault();
            const alert = $("#contact-error");
            const success = $("#contact-success");
            alert.classList.remove("visible");
            success.classList.remove("visible");
            const data = Object.fromEntries(new FormData(form).entries());
            data.consent = form.elements.consent.checked;
            const button = $('button[type="submit"]', form);
            button.disabled = true;
            button.textContent = "Отправляем…";
            try {
                const result = await api("/api/contact", {
                    method: "POST",
                    body: JSON.stringify(data),
                });
                success.textContent = `Сообщение № ${result.message.code} сохранено. Спасибо за обращение!`;
                success.classList.add("visible");
                form.reset();
            } catch (error) {
                alert.textContent = error.message;
                alert.classList.add("visible");
            } finally {
                button.disabled = false;
                button.innerHTML = "Отправить сообщение <span>→</span>";
            }
        });
    }
    function initRoomFilters() {
        const filter = $("#room-filter");
        if (!filter) return;
        $$(".filter-chip", filter).forEach((button) =>
            button.addEventListener("click", () => {
                $$(".filter-chip", filter).forEach((item) =>
                    item.classList.toggle("active", item === button),
                );
                const kind = button.dataset.filter;
                $$(".room-card", $("#room-filter-grid")).forEach((card) => {
                    card.hidden = kind !== "all" && card.dataset.kind !== kind;
                });
            }),
        );
    }

    async function boot() {
        await loadContent();
        const main = $("#main");
        const page =
            main?.dataset.page === "index"
                ? "home"
                : main?.dataset.page || "home";
        renderHeader(page);
        renderFooter();
        const templates = {
            home: homePage,
            rooms: roomsPage,
            services: servicesPage,
            offers: offersPage,
            winter: winterPage,
            about: aboutPage,
            contacts: contactsPage,
            booking: bookingPage,
            privacy: privacyPage,
            terms: termsPage,
            consent: consentPage,
            details: detailsPage,
        };
        main.innerHTML = (templates[page] || homePage)();
        initQuickSearch();
        initBookingForm();
        initContactForm();
        initRoomFilters();
        initPromoCodeCopy();
        document.documentElement.lang = "ru";
        if (location.hash)
            document
                .getElementById(location.hash.slice(1))
                ?.scrollIntoView({ block: "start" });
    }
    document.addEventListener("DOMContentLoaded", boot);
})();
