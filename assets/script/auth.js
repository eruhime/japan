// --- ШАГ 1: ПОДКЛЮЧЕНИЕ К SUPABASE ---

// 1. Возьмите 'URL проекта' со страницы API в Supabase
const SUPABASE_URL = 'https://ВАШ_URL_ПРОЕКТА.supabase.co'; 

// 2. Возьмите 'anon' (public) key со страницы API
const SUPABASE_KEY = 'ВАШ_ANON_PUBLIC_KEY'; 

// Создаем "мост" к нашей базе данных
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// --- ШАГ 2: "ОЖИВЛЯЕМ" ФОРМУ ---

// Находим нашу форму, кнопку и поле для сообщений из register.html
const registerForm = document.getElementById('register-form');
const messageEl = document.getElementById('message');

// Добавляем "слушателя" на нашу форму
registerForm.addEventListener('submit', async (event) => {
    // Не даем форме перезагрузить страницу
    event.preventDefault(); 

    // Получаем все данные, которые ввел пользователь
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const username = document.getElementById('username').value;
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;

    messageEl.textContent = 'Регистрация...'; // Сообщение о процессе

    // --- ШАГ 3: РЕГИСТРАЦИЯ ПОЛЬЗОВАТЕЛЯ ---
    
    // Это главная команда. Мы "просим" Supabase создать нового пользователя.
    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            // Сюда мы передаем ДОПОЛНИТЕЛЬНЫЕ данные
            // Наш SQL-триггер "поймает" эти данные
            // и положит их в нашу таблицу 'profiles'
            data: {
                username: username,
                first_name: firstName,
                last_name: lastName
            }
        }
    });

    // --- ШАГ 4: ОТВЕТ ---

    if (error) {
        // Если Supabase вернул ошибку (например, "такой E-mail уже есть")
        console.error('Ошибка регистрации:', error.message);
        messageEl.textContent = `Ошибка: ${error.message}`;
        messageEl.style.color = 'red';
    } else {
        // УСПЕХ!
        console.log('Пользователь создан:', data.user);
        messageEl.textContent = 'Успешно! Проверьте свой e-mail для подтверждения.';
        messageEl.style.color = 'green';
        
        // Очищаем форму
        registerForm.reset();
    }
});