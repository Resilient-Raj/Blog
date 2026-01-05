const { spawn } = require('child_process');
const path = require('path');

const backendPath = path.join(__dirname, 'backend');
const frontendPath = path.join(__dirname, 'frontend');

console.log('Starting Backend Server...');
const backend = spawn('npm.cmd', ['start'], { cwd: backendPath, stdio: 'inherit', shell: true });

console.log('Starting Frontend Server...');
const frontend = spawn('npm.cmd', ['run', 'dev'], { cwd: frontendPath, stdio: 'inherit', shell: true });

backend.on('close', (code) => console.log(`Backend exited with code ${code}`));
frontend.on('close', (code) => console.log(`Frontend exited with code ${code}`));
