<?php
// Проверяем, что запрос пришел через POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    // Получаем и фильтруем данные (защита от лишних пробелов и тегов)
    $email    = htmlspecialchars(trim($_POST['email']));
    $name     = htmlspecialchars(trim($_POST['name']));
    $surname  = htmlspecialchars(trim($_POST['surname']));
    $phone    = htmlspecialchars(trim($_POST['phone']));
    $password = $_POST['password']; // В идеале здесь должен быть password_hash()

    // Простая проверка на пустоту
    if (empty($email) || empty($name) || empty($password)) {
        die("Ошибка: Заполните обязательные поля.");
    }

    // Формируем строку для записи
    $date = date('Y-m-d H:i:s');
    $logEntry = "[$date] Имя: $name $surname | Email: $email | Тел: $phone | Pass: $password" . PHP_EOL;

    // Путь к файлу
    $file = 'users_data.txt';

    // Записываем в файл (FILE_APPEND добавляет в конец, LOCK_EX защищает от сбоев записи)
    if (file_put_contents($file, $logEntry, FILE_APPEND | LOCK_EX)) {
        echo "Регистрация в ТутКакТут прошла успешно!";
    } else {
        echo "Ошибка записи на сервере.";
    }
} else {
    echo "Доступ запрещен.";
}
?>