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
var logUser = function (user) {
    var message = user.isActive ? user.name.toUpperCase() : "Inactive User: ".concat(user.name);
    console.log(message);
};
function processUsers(users) {
    users.forEach(logUser);
}
