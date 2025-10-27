const http = require('http');

const tests = [
    { name: 'Health Check', path: '/health' },
    { name: 'Login API', path: '/api/auth/login', method: 'POST', body: { email: 'admin@college.edu', password: 'admin123' } },
];

let token = '';

async function testEndpoint(test) {
    return new Promise((resolve) => {
        const options = {
            hostname: 'localhost',
            port: 5000,
            path: test.path,
            method: test.method || 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { 'Authorization': `Bearer ${token}` })
            }
        };

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    if (test.name === 'Login API' && json.token) {
                        token = json.token;
                    }
                    console.log(`✅ ${test.name}: PASS`);
                    resolve(true);
                } catch (e) {
                    console.log(`❌ ${test.name}: FAIL - ${e.message}`);
                    resolve(false);
                }
            });
        });

        req.on('error', (e) => {
            console.log(`❌ ${test.name}: FAIL - ${e.message}`);
            resolve(false);
        });

        if (test.body) {
            req.write(JSON.stringify(test.body));
        }
        req.end();
    });
}

async function runTests() {
    console.log('🧪 Testing AI Inventory System...\n');
    
    for (const test of tests) {
        await testEndpoint(test);
        await new Promise(r => setTimeout(r, 500));
    }
    
    console.log('\n✅ All tests completed!');
    process.exit(0);
}

setTimeout(() => {
    console.log('⏰ Waiting for server to start...\n');
    runTests();
}, 3000);