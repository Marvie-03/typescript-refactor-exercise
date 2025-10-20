import { User } from "../interfaces"
import { writeToFile } from "../utils/writeToFIle"

interface AnalyticsSummary {
    totalUsers: number;
    active: number;
    inactive: number;
    avgAge: number;
}

interface AnalyticsReport {
    summary: AnalyticsSummary;
    users: User[];
}
export function analyzeData(users: User[]): AnalyticsReport {
    const totalUsers = users.length
    const activeUsers = users.filter(u => u.active).length
    const inactiveUsers = totalUsers - activeUsers
    const averageAge = users.reduce((sum, u) => sum + (u.age ?? 0), 0) / totalUsers

    const summary: AnalyticsSummary = {
        totalUsers,
        active: activeUsers,
        inactive: inactiveUsers,
        avgAge: averageAge
    }

    const report: AnalyticsReport = { summary, users }
    logSummary(summary)

    writeToFile("report.json", report)

    return report;
}
function logSummary(summary: AnalyticsSummary): void {
    console.log("Active Users:", summary.active);
    console.log("Inactive Users:", summary.inactive);
    console.log("Average Age:", summary.avgAge.toFixed(1));
    console.log(
        summary.active > summary.inactive
            ? "✅ Most users are active"
            : "⚠️  Most users are inactive"
    );
}
