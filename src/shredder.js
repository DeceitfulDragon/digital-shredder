const fs = require('fs');

// Main file obfuscation logic
function shredFile(filePath) {
    const size = fs.statSync(filePath).size;
    // r+ allows read and write
    const fd = fs.openSync(filePath, 'r+');
    fs.writeSync(fd, Buffer.alloc(size, 0x00), 0, size, 0);
    // Sync disk cache
    fs.fsyncSync(fd);
    fs.closeSync(fd);
    fs.unlinkSync(filePath);
}

module.exports = { shredFile };