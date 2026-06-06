const fs = require('fs');

function log(message) {
    fs.appendFileSync('debug-log.txt', message + '\n');
}

log('Starting debug-config.js');

try {
    log('Trying to require ./metro.config.js');
    const metroConfig = require('./metro.config.js');
    log('metro.config.js loaded successfully: ' + JSON.stringify(Object.keys(metroConfig)));
} catch (error) {
    log('Error loading metro.config.js: ' + error.message);
    log('Stack: ' + error.stack);
}

try {
    log('Trying to require ./babel.config.js');
    const babelConfig = require('./babel.config.js');
    log('babel.config.js loaded successfully');
} catch (error) {
    log('Error loading babel.config.js: ' + error.message);
}

try {
    log('Trying to require ./tailwind.config.js');
    const tailwindConfig = require('./tailwind.config.js');
    log('tailwind.config.js loaded successfully');
} catch (error) {
    log('Error loading tailwind.config.js: ' + error.message);
}
