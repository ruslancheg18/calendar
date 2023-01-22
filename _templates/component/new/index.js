module.exports = [
    {
        type: 'input',
        name: 'name',
        message: 'Введи имя компонента:',
    },
    {
        type: 'input',
        name: 'folder',
        message: 'Папка куда класть:',
    },
    {
        type: 'toggle',
        name: 'isCreateStyles',
        message: 'Создать стили?',
        enabled: 'Да',
        disabled: 'Нет',
        initial: true,
    },
    {
        type: 'toggle',
        name: 'isCreateStory',
        message: 'Нужен файл для сторибука?',
        enabled: 'Да',
        disabled: 'Нет',
        initial: true,
    },
];
