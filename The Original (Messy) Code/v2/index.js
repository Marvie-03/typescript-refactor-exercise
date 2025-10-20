"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var analyze_1 = require("./services/analyze");
var data = [
    { name: "Ada", age: 24, active: true },
    { name: "Tunde", age: 30, active: false },
    { name: "Mimi", age: 28, active: true },
];
(0, analyze_1.analyzeData)(data);
