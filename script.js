// Переключение шагов
function nextStep() {
    const step1 = document.getElementById("step1");
    const step2 = document.getElementById("step2");

    step1.classList.remove("active");
    step2.classList.add("active");
}

function backStep() {
    const step1 = document.getElementById("step1");
    const step2 = document.getElementById("step2");

    step2.classList.remove("active");
    step1.classList.add("active");
}


// Валидация формы
function validateForm() {

    let email = document.getElementById("email").value.trim();
    let name = document.getElementById("name").value.trim();
    let surname = document.getElementById("surname").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value.trim();

    // EMAIL
    if (!email.includes("@") || !email.includes(".")) {
        alert("Введите правильный email ❌");
        return;
    }

    // ИМЯ
    if (name.length < 2) {
        alert("Имя должно быть больше 2 символов ❌");
        return;
    }

    // ФАМИЛИЯ
    if (surname.length < 2) {
        alert("Фамилия должна быть больше 2 символов ❌");
        return;
    }

    // ТЕЛЕФОН
    if (!/^[0-9+]+$/.test(phone)) {
        alert("Телефон должен содержать только цифры ❌");
        return;
    }

    if (phone.length < 10) {
        alert("Введите полный номер телефона ❌");
        return;
    }

    // ПАРОЛЬ
    if (password.length < 6) {
        alert("Пароль минимум 6 символов ❌");
        return;
    }

    // УСПЕХ
    alert("Регистрация успешна ✅");

    // Можно сохранить данные
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userName", name);
}

// =======================
// УСТАНОВКА МЕТКИ
// =======================
function setPlacemark(coords) {
    if (placemark) {
        placemark.geometry.setCoordinates(coords);
    } else {
        placemark = new ymaps.Placemark(coords);
        myMap.geoObjects.add(placemark);
    }
}

// =======================
// ПЕРЕКЛЮЧЕНИЕ ШАГОВ
// =======================
function nextStep() {
    document.getElementById("step1").classList.remove("active");
    document.getElementById("step2").classList.add("active");
}

function backStep() {
    document.getElementById("step2").classList.remove("active");
    document.getElementById("step1").classList.add("active");
}

// =======================
// ВАЛИДАЦИЯ ФОРМЫ
// =======================
function validateForm() {
    let email = document.getElementById("email").value.trim();
    let name = document.getElementById("name").value.trim();
    let surname = document.getElementById("surname").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value.trim();

    if (!email.includes("@") || !email.includes(".")) {
        alert("Введите правильный email ❌");
        return;
    }

    if (name.length < 2) {
        alert("Имя минимум 2 символа ❌");
        return;
    }

    if (surname.length < 2) {
        alert("Фамилия минимум 2 символа ❌");
        return;
    }

    if (!/^[0-9+]+$/.test(phone) || phone.length < 10) {
        alert("Введите корректный телефон ❌");
        return;
    }

    if (password.length < 6) {
        alert("Пароль минимум 6 символов ❌");
        return;
    }

    localStorage.setItem("userEmail", email);
    localStorage.setItem("userName", name);

    alert("Регистрация успешна ✅");
}

function showRegister() {
    document.getElementById("loginForm").classList.remove("active");
    document.getElementById("registerForm").classList.add("active");
}

function showLogin() {
    document.getElementById("registerForm").classList.remove("active");
    document.getElementById("loginForm").classList.add("active");
}

function sideScroll(direction) {
    const container = document.getElementById('food-carousel');
    const scrollAmount = 240; // Ширина карточки + отступ
    
    // Максимально возможная прокрутка вправо
    const maxScrollLeft = container.scrollWidth - container.clientWidth;

    if (direction === 'left') {
        // Если мы в самом начале и жмем "влево" — прыгаем в конец
        if (container.scrollLeft <= 0) {
            container.scrollTo({
                left: maxScrollLeft,
                behavior: 'smooth'
            });
        } else {
            container.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        }
    } else {
        // Если мы в самом конце и жмем "вправо" — прыгаем в начало
        if (container.scrollLeft >= maxScrollLeft - 1) { // -1 для точности браузеров
            container.scrollTo({
                left: 0,
                behavior: 'smooth'
            });
        } else {
            container.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        }
    }
}

//слйдер

document.addEventListener('DOMContentLoaded', () => {
    // Ищем контейнер именно для брендов, чтобы не путать с другими слайдерами
    const brandsSection = document.querySelector('.brands-section');
    
    if (!brandsSection) return;

    const track = brandsSection.querySelector('.slider-track');
    const nextBtn = brandsSection.querySelector('.next');
    const prevBtn = brandsSection.querySelector('.prev');

    if (!track || !nextBtn || !prevBtn) return;

    // Функция для пересчета ширины (чтобы работало при изменении размера окна)
    const getScrollWidth = () => {
        const item = track.firstElementChild;
        const style = window.getComputedStyle(track);
        const gap = parseInt(style.gap) || 20;
        return item.offsetWidth + gap;
    };

    nextBtn.onclick = (e) => {
        e.preventDefault(); // На всякий случай, если кнопка — это ссылка
        const scrollWidth = getScrollWidth();

        track.style.transition = 'transform 0.5s ease-in-out';
        track.style.transform = `translateX(-${scrollWidth}px)`;

        setTimeout(() => {
            track.style.transition = 'none';
            track.appendChild(track.firstElementChild);
            track.style.transform = 'translateX(0)';
        }, 500);
    };

    prevBtn.onclick = (e) => {
        e.preventDefault();
        const scrollWidth = getScrollWidth();

        track.style.transition = 'none';
        track.prepend(track.lastElementChild);
        track.style.transform = `translateX(-${scrollWidth}px)`;

        setTimeout(() => {
            track.style.transition = 'transform 0.5s ease-in-out';
            track.style.transform = 'translateX(0)';
        }, 10);
    };
});

function slideFaq(distance) {
    const track = document.getElementById('faq-track');
    track.scrollBy({
        left: distance,
        behavior: 'smooth'
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    const resultsDropdown = document.getElementById('search-results');

    if (!searchInput || !resultsDropdown) return;

    // Полный список ресторанов с page4.html
    const restaurants = [
        { name: 'Bahandi', search: 'bahandi' },
        { name: '555 столовая', search: '555' },
        { name: 'Shaurma Food', search: 'shaurma food' },
        { name: 'Бургер кинг', search: 'бургер кинг' },
        { name: 'KFC', search: 'kfc' },
        { name: 'Marshal Grill', search: 'marshal grill' },
        { name: 'Wedrink', search: 'wedrink' },
        { name: 'Zebra coffee', search: 'zebra coffee' },
        { name: 'Doner Shop', search: 'doner shop' },
        { name: 'Papa Johns', search: 'papa johns' },
        { name: 'Discovery coffee', search: 'discovery coffee' },
        { name: 'МясоRубка', search: 'мясорубка' },
        { name: 'Donerium', search: 'donerium' },
        { name: 'Doner Bro', search: 'doner bro' },
        { name: "Nathan's Famous", search: "nathan's famous" },
        { name: 'Soчно Шаурма', search: 'soчно шаурма' },
        { name: 'Дракон', search: 'дракон' },
        { name: 'Бургер Et', search: 'бургер Et' },
        { name: 'Тетя мотя', search: 'тетя мотя' },
        { name: 'Durum Doner', search: 'durum doner' },
        { name: 'Лосось №1 Кокшетау', search: 'лосось' },
        { name: 'Tandau Food', search: 'tandau food' },
        { name: 'Шашлык ovv13', search: 'шашлык' },
        { name: 'Chef Chicken', search: 'chef chicken' },
        { name: 'Burger King', search: 'burger king' },
        { name: 'Lanzhou', search: 'lanzhou' },
        { name: 'Coffee Boom', search: 'coffee boom' },
        { name: 'All of Burger', search: 'all of burger' },
        { name: 'Nanduk', search: 'nanduk' },
        { name: 'Boba Donuts', search: 'boba donuts' },
        { name: 'Korean Street Food', search: 'korean street food' },
        { name: 'Ctr Chicken', search: 'ctr chicken' },
    ];

    // Найти и проскроллить к ресторану на текущей странице
    function goToRestaurant(name) {
        const query = name.toLowerCase().trim();
        let firstMatch = null;

        // Поиск в карусели
        document.querySelectorAll('.item').forEach(item => {
            const n = item.querySelector('.item-details p');
            if (n && n.textContent.toLowerCase().includes(query)) {
                if (!firstMatch) firstMatch = item;
            }
        });

        // Поиск в карточках доставки
        document.querySelectorAll('.delivery-card').forEach(card => {
            const n = card.querySelector('.restaurant-name');
            if (n && n.textContent.toLowerCase().includes(query)) {
                if (!firstMatch) firstMatch = card;
            }
        });

        // Поиск в партнёрах
        document.querySelectorAll('.brand-card').forEach(card => {
            const n = card.querySelector('.brand-name');
            if (n && n.textContent.toLowerCase().includes(query)) {
                if (!firstMatch) firstMatch = card;
            }
        });

        if (firstMatch) {
            resultsDropdown.style.display = 'none';
            firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    // Показать результаты поиска в dropdown
    function showResults(query) {
        resultsDropdown.innerHTML = '';

        if (!query) {
            resultsDropdown.style.display = 'none';
            return;
        }

        const filtered = restaurants.filter(r =>
            r.name.toLowerCase().includes(query.toLowerCase())
        );

        if (filtered.length > 0) {
            filtered.forEach(item => {
                const div = document.createElement('div');
                div.className = 'wolt-result-item';
                div.textContent = item.name;
                div.addEventListener('click', () => {
                    goToRestaurant(item.name);
                });
                resultsDropdown.appendChild(div);
            });
            resultsDropdown.style.display = 'block';
        } else {
            resultsDropdown.style.display = 'none';
        }
    }

    // Ввод текста — показываем dropdown
    searchInput.addEventListener('input', (e) => {
        showResults(e.target.value.trim());
    });

    // Нажатие Enter — переход на page4.html с поиском
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = searchInput.value.trim();
            if (query.length > 0) {
                goToRestaurant(query);
            }
        }
    });

    // Клик по иконке поиска — тоже переход
    const searchIconBox = document.querySelector('.search-icon-box');
    if (searchIconBox) {
        searchIconBox.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query.length > 0) {
                goToRestaurant(query);
            }
        });
    }

    // Закрываем dropdown при клике вне поиска
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-wolt-style')) {
            resultsDropdown.style.display = 'none';
        }
    });
});


// Бургер меню логика
document.addEventListener('DOMContentLoaded', () => {
    const burgerMenu = document.querySelector('.burger-menu');
    const nav = document.querySelector('.flex-header nav');
    const navUl = document.querySelector('.flex-header nav ul');
    
    if (burgerMenu && nav) {
        burgerMenu.addEventListener('click', () => {
            nav.classList.toggle('show');
            navUl.classList.toggle('show');
            // Меняем иконку при открытии/закрытии
            const icon = burgerMenu.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });

        // Закрываем меню при клике на ссылку
        if (navUl) {
            navUl.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    nav.classList.remove('show');
                    navUl.classList.remove('show');
                    const icon = burgerMenu.querySelector('i');
                    if (icon) {
                        icon.classList.add('fa-bars');
                        icon.classList.remove('fa-times');
                    }
                });
            });
        }
    }
});

// =============================================================
// AJAX ОБРАБОТЧИКИ АВТОРИЗАЦИИ (auth.php)
// =============================================================

/**
 * Показать сообщение в блоке ответа
 * @param {HTMLElement} box — контейнер для сообщения
 * @param {string} text — текст сообщения
 * @param {boolean} isSuccess — успех или ошибка
 */
function showAuthMessage(box, text, isSuccess) {
    if (!box) return;
    box.textContent = text;
    box.className = 'auth-response ' + (isSuccess ? 'auth-success' : 'auth-error');
    box.style.display = 'block';
}

/**
 * Клиентская валидация формы регистрации
 * @returns {string|null} — текст ошибки или null если всё ок
 */
function validateRegForm() {
    const email    = document.getElementById('reg_email')?.value.trim();
    const name     = document.getElementById('reg_name')?.value.trim();
    const surname  = document.getElementById('reg_surname')?.value.trim();
    const phone    = document.getElementById('reg_phone')?.value.trim();
    const password = document.getElementById('reg_password')?.value;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return 'Введите корректный email адрес.';
    }
    if (!name || name.length < 2) {
        return 'Имя должно содержать минимум 2 символа.';
    }
    if (!surname || surname.length < 2) {
        return 'Фамилия должна содержать минимум 2 символа.';
    }
    if (!phone || !/^[\d\+\-\(\)\s]{10,20}$/.test(phone)) {
        return 'Введите корректный номер телефона.';
    }
    if (!password || password.length < 8) {
        return 'Пароль должен содержать минимум 8 символов.';
    }
    return null;
}

// ===== ФОРМА РЕГИСТРАЦИИ =====
const regFormEl = document.getElementById('regFormData');
if (regFormEl) {
    regFormEl.addEventListener('submit', function(e) {
        e.preventDefault();

        const responseBox = document.getElementById('regResponse');

        // Клиентская валидация
        const validationError = validateRegForm();
        if (validationError) {
            showAuthMessage(responseBox, validationError, false);
            return;
        }

        // Показываем загрузку
        showAuthMessage(responseBox, '⏳ Регистрация...', false);
        responseBox.className = 'auth-response auth-loading';

        const formData = new FormData(this);

        fetch('auth.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            showAuthMessage(responseBox, data.message, data.success);

            if (data.success) {
                this.reset();
                // Через 2 секунды переключаем на форму входа
                setTimeout(() => {
                    showLogin();
                    responseBox.style.display = 'none';
                }, 2000);
            }
        })
        .catch(error => {
            console.error('Ошибка:', error);
            showAuthMessage(responseBox, 'Ошибка соединения с сервером.', false);
        });
    });
}

// ===== ФОРМА ВХОДА =====
const loginFormEl = document.getElementById('loginFormData');
if (loginFormEl) {
    loginFormEl.addEventListener('submit', function(e) {
        e.preventDefault();

        const responseBox = document.getElementById('loginResponse');
        const login = document.getElementById('login_user')?.value.trim();
        const pass  = document.getElementById('login_pass')?.value;

        // Клиентская валидация
        if (!login) {
            showAuthMessage(responseBox, 'Введите Email или имя пользователя.', false);
            return;
        }
        if (!pass || pass.length < 8) {
            showAuthMessage(responseBox, 'Пароль должен содержать минимум 8 символов.', false);
            return;
        }

        // Показываем загрузку
        showAuthMessage(responseBox, '⏳ Вход...', false);
        responseBox.className = 'auth-response auth-loading';

        const formData = new FormData(this);

        fetch('auth.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            showAuthMessage(responseBox, data.message, data.success);

            if (data.success) {
                // Сохраняем данные пользователя в localStorage
                localStorage.setItem('userEmail', data.user.email);
                localStorage.setItem('userName', data.user.name);
                localStorage.setItem('userId', data.user.id);
                localStorage.setItem('loggedIn', 'true');

                // Через 1.5 секунды перенаправляем на главную
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            }
        })
        .catch(error => {
            console.error('Ошибка:', error);
            showAuthMessage(responseBox, 'Ошибка соединения с сервером.', false);
        });
    });
}