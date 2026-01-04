const i18n = require('i18n');
const path = require('path');

i18n.configure({
    locales: ['en'],
    defaultLocale: 'en',
    directory: path.join(__dirname, '../locales'),
    objectNotation: true,
    updateFiles: false,
    syncFiles: false
});

module.exports = i18n;
