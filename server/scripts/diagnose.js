const fs = require('fs');
const path = require('path');

const index = path.join(__dirname, '../src/index.js');
console.log('Checking:', index);

if (fs.existsSync(index)) {
    console.log('File exists.');
    console.log('Content preview:', fs.readFileSync(index, 'utf8').substring(0, 50));
    try {
        require('../src/index.js');
        console.log('Require successful (or started)');
    } catch (e) {
        const errorLog = {
            message: e.message,
            code: e.code,
            path: e.path, // Try to capture path if available
            stack: e.stack
        };
        fs.writeFileSync('error.json', JSON.stringify(errorLog, null, 2));
        console.error('Error info written to error.json');
    }
} else {
    console.error('File does NOT exist.');
}
