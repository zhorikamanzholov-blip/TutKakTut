<?php
/**
 * Скрипт создания базы данных и таблицы users
 * Запустите один раз: http://localhost/setup_db.php
 * 
 * Сайт: ТутКакТут
 */

// Настройки (должны совпадать с db.php)
$host    = 'localhost';
$user    = 'root';
$pass    = '';
$dbName  = 'tutkaktut';
$charset = 'utf8mb4';

try {
    // 1. Подключаемся к MySQL БЕЗ указания базы данных
    $pdo = new PDO("mysql:host=$host;charset=$charset", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);

    // 2. Создаём базу данных, если её нет
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `$dbName` 
                DEFAULT CHARACTER SET utf8mb4 
                COLLATE utf8mb4_unicode_ci");
    echo "✅ База данных '$dbName' создана (или уже существует).<br>";

    // 3. Переключаемся на созданную базу
    $pdo->exec("USE `$dbName`");

    // 4. Создаём таблицу users
    $sql = "
        CREATE TABLE IF NOT EXISTS `users` (
            `id`         INT AUTO_INCREMENT PRIMARY KEY,
            `email`      VARCHAR(255) NOT NULL UNIQUE,
            `first_name` VARCHAR(100) NOT NULL,
            `last_name`  VARCHAR(100) NOT NULL,
            `phone`      VARCHAR(20)  NOT NULL,
            `password`   VARCHAR(255) NOT NULL COMMENT 'Хэш пароля (password_hash)',
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            
            INDEX `idx_email` (`email`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ";

    $pdo->exec($sql);
    echo "✅ Таблица 'users' создана (или уже существует).<br>";

    echo "<br><strong>🎉 Готово! Теперь можно пользоваться регистрацией и входом.</strong>";
    echo "<br><a href='sign.html'>← Перейти на страницу входа</a>";

} catch (PDOException $e) {
    echo "❌ Ошибка: " . $e->getMessage();
}
?>
