const http = require('http');

const BASE_URL = 'http://localhost:5000/api/auth';
const TEST_USER = {
    email: `test.auth.${Date.now()}@example.com`,
    password: 'password123',
    name: 'Auth Tester'
};

const request = (method, path, data = null, token = null) => {
    return new Promise((resolve, reject) => {
        const url = new URL(BASE_URL + path);
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        const req = http.request(url, options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    const parsed = body ? JSON.parse(body) : {};
                    resolve({ status: res.statusCode, body: parsed });
                } catch (e) {
                    resolve({ status: res.statusCode, body: body });
                }
            });
        });

        req.on('error', (e) => reject(e));

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
};

const runTests = async () => {
    console.log('--- Starting Auth API Tests ---');

    // 1. Register
    console.log('\n1. Testing Register...');
    const registerRes = await request('POST', '/register', TEST_USER);
    console.log(`Status: ${registerRes.status}`);
    if (registerRes.status !== 201) {
        console.error('Register failed:', registerRes.body);
        process.exit(1);
    }
    console.log('Register successful.');

    // 2. Login
    console.log('\n2. Testing Login...');
    const loginRes = await request('POST', '/login', { email: TEST_USER.email, password: TEST_USER.password });
    console.log(`Status: ${loginRes.status}`);
    if (loginRes.status !== 200) {
        console.error('Login failed:', loginRes.body);
        process.exit(1);
    }
    const token = loginRes.body.token;
    console.log('Login successful. Token received.');

    // 3. Me (Protected Route)
    console.log('\n3. Testing Protected Route (/me)...');
    const meRes = await request('GET', '/me', null, token);
    console.log(`Status: ${meRes.status}`);
    if (meRes.status !== 200) {
        console.error('Me failed:', meRes.body);
    } else {
        console.log('Protected route accessed successfully:', meRes.body.email);
    }

    console.log('\n--- Auth Tests Completed ---');
};

runTests().catch(console.error);
