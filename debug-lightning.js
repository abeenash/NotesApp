try {
    const lightningcss = require('lightningcss');
    console.log('lightningcss load success', Object.keys(lightningcss));
} catch (e) {
    console.error('lightningcss load failed', e);
}

try {
    // Try the nested one
    const nested = require('react-native-css-interop/node_modules/lightningcss');
    console.log('nested lightningcss load success');
} catch (e) {
    // console.error('nested lightningcss load failed', e);
}
