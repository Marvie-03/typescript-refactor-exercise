interface User{
    name:string,
    age:number,
}

function getAgeGroup(user: User){
    return user.age > 18 ? 'Adult': 'Minor'
}
function logUserInfo(user: User): void{
    console.log(`${user.name} is a/an ${getAgeGroup(user)}`)
}