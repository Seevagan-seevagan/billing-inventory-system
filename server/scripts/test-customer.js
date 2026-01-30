const http = require('http');

// Configuration
const BASE_URL = 'http://localhost:5000/api';
const EMAIL = 'test-customer-api@example.com';
const PASSWORD = 'password123';
let TOKEN = '';

// Helper to make requests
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
    console.log('--- Starting Customer API Tests ---');

    console.log('\n1. Authenticating...');
    // Try to login first
    let authRes = await request('POST', '/auth/login', { email: EMAIL, password: PASSWORD });

    if (authRes.status !== 200) {
        console.log('Login failed, trying to register...');
        authRes = await request('POST', '/auth/register', { email: EMAIL, password: PASSWORD, name: 'Test User' });
    }

    if (authRes.status !== 200 && authRes.status !== 201) {
        console.error('Failed to authenticate:', authRes.body);
        process.exit(1);
    }

    TOKEN = authRes.body.token;
    console.log('Authenticated successfully.');

    // 2. Create Customer
    console.log('\n2. Creating Customer...');
    const newCustomer = {
        name: 'John Doe',
        email: `john.doe.${Date.now()}@example.com`,
        phone: '1234567890',
        address: '123 Main St'
    };

    const createRes = await request('POST', '/customers', newCustomer, TOKEN);
    console.log(`Status: ${createRes.status}`);
    if (createRes.status !== 201) {
        console.error('Create failed:', createRes.body);
        process.exit(1);
    }
    const customerId = createRes.body.id;
    console.log(`Created customer ID: ${customerId}`);

    // 3. Get All Customers
    console.log('\n3. Getting All Customers...');
    const listRes = await request('GET', '/customers', null, TOKEN);
    console.log(`Status: ${listRes.status}`);
    console.log(`Count: ${listRes.body.length}`);

    // 4. Get Single Customer
    console.log(`\n4. Getting Customer ${customerId}...`);
    const getRes = await request('GET', `/customers/${customerId}`, null, TOKEN);
    console.log(`Status: ${getRes.status}`);
    if (getRes.status !== 200) {
        console.error('Get failed:', getRes.body);
    }

    // 5. Update Customer
    console.log(`\n5. Updating Customer ${customerId}...`);
    const updateRes = await request('PUT', `/customers/${customerId}`, { ...newCustomer, name: 'Jane Doe' }, TOKEN);
    console.log(`Status: ${updateRes.status}`);
    if (updateRes.status !== 200) {
        console.error('Update failed:', updateRes.body);
    } else {
        console.log('Name updated to:', updateRes.body.name);
    }

    // 6. Delete Customer
    console.log(`\n6. Deleting Customer ${customerId}...`);
    const deleteRes = await request('DELETE', `/customers/${customerId}`, null, TOKEN);
    console.log(`Status: ${deleteRes.status}`);
    if (deleteRes.status !== 200) {
        console.error('Delete failed:', deleteRes.body);
    }

    // 7. Test Validation (Bad Request)
    console.log('\n7. Testing Validation (Expect 400)...');
    const badRes = await request('POST', '/customers', { email: 'bad@request' }, TOKEN); // Missing name
    console.log(`Status: ${badRes.status}`);
    console.log(`Body:`, badRes.body);

    // 8. Test Invalid ID (Bad Request)
    console.log('\n8. Testing Invalid ID (Expect 400)...');
    const invalidIdRes = await request('GET', '/customers/abc', null, TOKEN);
    console.log(`Status: ${invalidIdRes.status}`);
    console.log(`Body:`, invalidIdRes.body);

    console.log('\n--- Tests Completed ---');
};

runTests().catch(console.error);
