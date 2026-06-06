try {
    const metroConfig = require('./metro.config.js');
    console.log('metro.config.js loaded successfully');
} catch (error) {
    console.error('Error loading metro.config.js:', error);
}

try {
    const babelConfig = require('./babel.config.js');
    console.log('babel.config.js loaded successfully');
} catch (error) {
    console.error('Error loading babel.config.js:', error);
}

try {
    const tailwindConfig = require('./tailwind.config.js');
    console.log('tailwind.config.js loaded successfully');
} catch (error) {
    console.error('Error loading tailwind.config.js:', error);
}
