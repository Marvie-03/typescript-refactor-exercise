// analytics.ts

export function analyzeData(users: any) {
  let actives = 0
  let inactives = 0
  let totals = 0
  let avg = 0
  let totalAge = 0

  for (let i = 0; i < users.length; i++) {
    let u = users[i]
    if (u.active) {
      actives++
    } else {
      inactives++
    }
    if (u.age) {
      totalAge += u.age
    }
    totals++
  }

  avg = totalAge / totals

  console.log("Active Users:", actives)
  console.log("Inactive Users:", inactives)
  console.log("Average Age:", avg.toFixed(1))

  const report = {
    summary: {
      totalUsers: totals,
      active: actives,
      inactive: inactives,
      avgAge: avg
    },
    users: users
  }

  if (actives > inactives) {
    console.log("✅ Most users are active")
  } else {
    console.log("⚠️  Most users are inactive")
  }

  // Export report to JSON
  const fs = require("fs")
  fs.writeFileSync("./report.json", JSON.stringify(report, null, 2))
}
