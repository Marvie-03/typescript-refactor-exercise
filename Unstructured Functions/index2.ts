interface User {
    name: string,
    isActive: boolean
}
// function processUsers(users: any[]) {
//   for (let i = 0; i < users.length; i++) {
//     const u = users[i];
//     if (u.isActive) {
//       console.log(u.name.toUpperCase());
//     } else {
//       console.log('Inactive user:', u.name);
//     }
//   }
// }
const logUser = (user: User): void => {
    const message = user.isActive ? user.name.toUpperCase() : `Inactive User: ${user.name}`
    console.log(message)
}

function processUsers(users: User[]): void {
    users.forEach(logUser);
}