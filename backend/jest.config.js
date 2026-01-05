const path = require('path');

module.exports = {
    rootDir: path.resolve(__dirname),
    testEnvironment: 'node',
    testEnvironmentOptions: {
        NODE_ENV: 'test',
    },
    restoreMocks: true,
    coveragePathIgnorePatterns: ['node_modules', 'src/config', 'src/app.js', 'tests'],
    coverageReporters: ['text', 'lcov', 'clover', 'html'],
    testMatch: [
        '**/tests/**/*.test.js'
    ],
    verbose: true
};
