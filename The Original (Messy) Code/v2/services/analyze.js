"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeData = analyzeData;
var writeToFIle_1 = require("../utils/writeToFIle");
function analyzeData(users) {
    var totalUsers = users.length;
    var activeUsers = users.filter(function (u) { return u.active; }).length;
    var inactiveUsers = totalUsers - activeUsers;
    var averageAge = users.reduce(function (sum, u) { var _a; return sum + ((_a = u.age) !== null && _a !== void 0 ? _a : 0); }, 0) / totalUsers;
    var summary = {
        totalUsers: totalUsers,
        active: activeUsers,
        inactive: inactiveUsers,
        avgAge: averageAge
    };
    var report = { summary: summary, users: users };
    logSummary(summary);
    (0, writeToFIle_1.writeToFile)("report.json", report);
    return report;
}
function logSummary(summary) {
    console.log("Active Users:", summary.active);
    console.log("Inactive Users:", summary.inactive);
    console.log("Average Age:", summary.avgAge.toFixed(1));
    console.log(summary.active > summary.inactive
        ? "✅ Most users are active"
        : "⚠️  Most users are inactive");
}
