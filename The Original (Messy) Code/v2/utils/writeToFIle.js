"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeToFile = writeToFile;
var fs = require("fs");
function writeToFile(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}
