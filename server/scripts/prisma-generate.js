require('dotenv').config();
const { exec } = require('child_process');

console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Loaded' : 'Not Loaded');

const processCmd = exec('npx prisma generate', { env: process.env }, (error, stdout, stderr) => {
    if (error) {
        console.error(`exec error: ${error}`);
        return;
    }
    console.log(`stdout: ${stdout}`);
    console.error(`stderr: ${stderr}`);
});

processCmd.stdout.pipe(process.stdout);
processCmd.stderr.pipe(process.stderr);
