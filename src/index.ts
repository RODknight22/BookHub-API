interface User {
  name: string;
  email: string;
  age: number;
}

function isAdult(user: User): boolean {
  return user.age >= 18;
}

const userTest: User = {
  name: "Carlos",
  email: "carlos@example.com",
  age: 20
};

console.log(`¿El usuario es mayor de edad?: ${isAdult(userTest)}`);