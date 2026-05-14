<?php
/**
 * Конфигурация и подключение к базе данных MySQL через PDO
 * Сайт: ТутКакТут
 */

// ===== НАСТРОЙКИ БАЗЫ ДАННЫХ =====
// Измените эти данные под свой сервер (XAMPP, OpenServer, и т.д.)
define('DB_HOST', 'localhost');
define('DB_NAME', 'tutkaktut');
define('DB_USER', 'root');
define('DB_PASS', '');         // На локальном сервере пароль обычно пустой
define('DB_CHARSET', 'utf8mb4');

/**
 * Создаёт и возвращает PDO-подключение к MySQL
 * 
 * @return PDO
 * @throws PDOException
 */
function getDB(): PDO
{
    static $pdo = null;

    if ($pdo === null) {
        $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;

        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,   // Исключения при ошибках
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,         // Ассоциативные массивы
            PDO::ATTR_EMULATE_PREPARES   => false,                    // Настоящие prepared statements
        ];

        try {
            $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
        } catch (PDOException $e) {
            // В продакшене не показывайте детали ошибки пользователю
            die(json_encode([
                'success' => false,
                'message' => 'Ошибка подключения к базе данных. Проверьте настройки в db.php.'
            ]));
        }
    }

    return $pdo;
}
?>
