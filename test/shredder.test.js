const test = require('node:test');
const assert = require('node:assert/strict');

const fs = require('fs');
const path = require('path');
const os = require('os');
const { shredFile } = require('../src/shredder');

test('shredFile removes the file', () => {
    // Temp directory
    const filePath = path.join(os.tmpdir(), 'shred_test_file.txt');
    fs.writeFileSync(filePath, 'data');
    shredFile(filePath);
    assert.equal(fs.existsSync(filePath), false);
});