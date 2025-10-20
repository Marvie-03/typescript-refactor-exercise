function handleUser(user: any) {
  console.log(user.name);
  if (user.age > 18) {
    console.log("Adult");
  } else {
    console.log("Minor");
  }
}

