const http = require('http');

const BASE_URL = 'http://localhost:5000/api/auth';
const TEST_USER = {
    email: `debug.reg.${Date.now()}@example.com`,
    password: 'password123',
    name: 'Debug Register'
};

const request = (method, path, data) => {
    return new Promise((resolve, reject) => {
        const url = new URL(BASE_URL + path);
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        const req = http.request(url, options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                console.log(`Status: ${res.statusCode}`);
                console.log(`Body: ${body}`);
                resolve();
            });
        });

        req.on('error', (e) => {
            console.error('Request Error:', e);
            reject(e);
        });

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
};

console.log('--- Debugging Register API ---');
console.log('Sending data:', TEST_USER);
request('POST', '/register', TEST_USER).catch(console.error);
