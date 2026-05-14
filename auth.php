<?php
/**
 * Единый обработчик авторизации — Регистрация и Вход
 * Сайт: ТутКакТут
 * 
 * Принимает POST-запросы с параметром 'action':
 *   - action=register  → Регистрация нового пользователя
 *   - action=login     → Вход существующего пользователя
 * 
 * Все ответы возвращаются в формате JSON.
 * Используются подготовленные выражения (prepared statements) для защиты от SQL-инъекций.
 */

session_start();
header('Content-Type: application/json; charset=utf-8');

require_once 'db.php';

// =============================================================================
// Только POST-запросы
// =============================================================================
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Метод не разрешён.']);
    exit;
}

// =============================================================================
// Определяем действие
// =============================================================================
$action = $_POST['action'] ?? '';

switch ($action) {
    case 'register':
        handleRegister();
        break;
    case 'login':
        handleLogin();
        break;
    default:
        echo json_encode(['success' => false, 'message' => 'Неизвестное действие.']);
        exit;
}

// =============================================================================
// РЕГИСТРАЦИЯ
// =============================================================================
function handleRegister(): void
{
    // 1. Получаем и очищаем данные
    $email     = trim($_POST['email'] ?? '');
    $firstName = trim($_POST['first_name'] ?? '');
    $lastName  = trim($_POST['last_name'] ?? '');
    $phone     = trim($_POST['phone'] ?? '');
    $password  = $_POST['password'] ?? '';

    // 2. Валидация
    $errors = [];

    // Email
    if (empty($email)) {
        $errors[] = 'Email обязателен для заполнения.';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Введите корректный email.';
    }

    // Имя
    if (empty($firstName) || mb_strlen($firstName) < 2) {
        $errors[] = 'Имя должно содержать минимум 2 символа.';
    }

    // Фамилия
    if (empty($lastName) || mb_strlen($lastName) < 2) {
        $errors[] = 'Фамилия должна содержать минимум 2 символа.';
    }

    // Телефон
    if (empty($phone)) {
        $errors[] = 'Телефон обязателен для заполнения.';
    } elseif (!preg_match('/^[\d\+\-\(\)\s]{10,20}$/', $phone)) {
        $errors[] = 'Введите корректный номер телефона.';
    }

    // Пароль — минимум 8 символов
    if (empty($password)) {
        $errors[] = 'Пароль обязателен для заполнения.';
    } elseif (mb_strlen($password) < 8) {
        $errors[] = 'Пароль должен содержать минимум 8 символов.';
    }

    // Если есть ошибки валидации — возвращаем
    if (!empty($errors)) {
        echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
        return;
    }

    // 3. Проверяем уникальность email в базе
    $db = getDB();

    $stmt = $db->prepare("SELECT id FROM users WHERE email = :email LIMIT 1");
    $stmt->execute([':email' => $email]);

    if ($stmt->fetch()) {
        echo json_encode(['success' => false, 'message' => 'Этот Email уже занят. Попробуйте войти.']);
        return;
    }

    // 4. Хэшируем пароль
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // 5. Вставляем нового пользователя (prepared statement)
    $stmt = $db->prepare("
        INSERT INTO users (email, first_name, last_name, phone, password)
        VALUES (:email, :first_name, :last_name, :phone, :password)
    ");

    $result = $stmt->execute([
        ':email'      => $email,
        ':first_name' => htmlspecialchars($firstName, ENT_QUOTES, 'UTF-8'),
        ':last_name'  => htmlspecialchars($lastName, ENT_QUOTES, 'UTF-8'),
        ':phone'      => htmlspecialchars($phone, ENT_QUOTES, 'UTF-8'),
        ':password'   => $hashedPassword,
    ]);

    if ($result) {
        echo json_encode([
            'success' => true,
            'message' => 'Регистрация прошла успешно! Теперь вы можете войти.'
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Ошибка при регистрации. Попробуйте позже.']);
    }
}

// =============================================================================
// ВХОД
// =============================================================================
function handleLogin(): void
{
    // 1. Получаем данные
    $login    = trim($_POST['login_user'] ?? '');
    $password = $_POST['login_pass'] ?? '';

    // 2. Валидация
    if (empty($login)) {
        echo json_encode(['success' => false, 'message' => 'Введите Email или имя пользователя.']);
        return;
    }

    if (empty($password)) {
        echo json_encode(['success' => false, 'message' => 'Введите пароль.']);
        return;
    }

    // 3. Ищем пользователя по email ИЛИ по имени (first_name)
    $db = getDB();

    $stmt = $db->prepare("
        SELECT id, email, first_name, last_name, password 
        FROM users 
        WHERE email = :login OR first_name = :login2 
        LIMIT 1
    ");
    $stmt->execute([
        ':login'  => $login,
        ':login2' => $login,
    ]);

    $user = $stmt->fetch();

    // 4. Пользователь не найден
    if (!$user) {
        echo json_encode(['success' => false, 'message' => 'Пользователь не найден.']);
        return;
    }

    // 5. Проверяем пароль через password_verify()
    if (!password_verify($password, $user['password'])) {
        echo json_encode(['success' => false, 'message' => 'Неверный пароль.']);
        return;
    }

    // 6. Успешный вход — стартуем сессию
    $_SESSION['user_id']    = $user['id'];
    $_SESSION['user_email'] = $user['email'];
    $_SESSION['user_name']  = $user['first_name'] . ' ' . $user['last_name'];
    $_SESSION['logged_in']  = true;

    echo json_encode([
        'success' => true,
        'message' => 'Добро пожаловать, ' . htmlspecialchars($user['first_name']) . '!',
        'user'    => [
            'id'    => $user['id'],
            'name'  => $user['first_name'] . ' ' . $user['last_name'],
            'email' => $user['email'],
        ]
    ]);
}
?>
