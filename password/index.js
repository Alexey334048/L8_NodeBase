const bcrypt = require('bcrypt');

console.log("Текущий режим работы MODE =", process.env.MODE)

const SALT_ROUNDS = 10;
const passwords = [
    'password1',
    'password2',
    'password3',
    'password4',
    'password5',
    'password6',
    'password7',
    'password8',
    'password9',
    'password10',
    'password11',
    'password12',
    'password13'
];

function hashPassword(password, index) {
    const start = Date.now();

    return bcrypt.hash(password, SALT_ROUNDS)
        .then(() => {
            const end = Date.now();
            const time = end - start;
            console.log(`Пароль ${index + 1} зашифрован за ${time} мс`);
            return time;
        });
}

Promise.all(
    passwords.map((password, index) => hashPassword(password, index))
).then(times => {
    console.log('\nОбщее время (макс):', Math.max(...times), 'мс');
}).catch(err => {
    console.error('Ошибка:', err);
});

/*
Время шифрования каждого пароля отличается, потому что:

1. bcrypt работает медленно специально, чтобы никто не мог быстро взломать пароль.

2. Все 13 паролей шифруются одновременно, но компьютер может делать только несколько шифрований одновременно.

3. Остальные пароли ждут своей очереди, поэтому время разное.

4. Первым паролям проще, они быстрее, последним — дольше.

5. Маленькие различия во времени зависят от того, на сколько заняты процессор и система.

*/