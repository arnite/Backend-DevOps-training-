/*

📝 Question (Easy)

You’re writing a small TypeScript program to keep track of a pet.

Create a variable petName with the type string and assign it the value "Luna".

Create a variable petAge with the type number and assign it the value 3.

Write a function describePet that takes both variables as parameters and returns a sentence like:

"My pet Luna is 3 years old."



// Solution
const petName: string = "luna";
const petAge: number = 3;

const describePet = (name: string, age: number): string => {
  return `My pet ${name} is ${age} years old`;
};

const result = describePet(petName, petAge);

console.log(result);
*/

/*
📝 Question (Medium)

You’re writing a small TypeScript utility for managing users.

Create an interface User with the following fields:

id (number)

username (string)

isActive (boolean)

Write a function getActiveUsers that:

Takes an array of User objects as a parameter.

Returns a new array containing only the users whose isActive is true.

Test the function with a sample array of at least 3 users, where only some are active.

⚡ Example expected output:
If you log the result, it should only print the active users.


interface User {
  id: number;
  username: string;
  isActive: boolean;
}

const arnold: User = { id: 24, username: "arnold", isActive: true };
const donald: User = { id: 17, username: "donald", isActive: false };
const marvis: User = { id: 12, username: "marvis", isActive: true };

const users: User[] = [arnold, donald, marvis];

const getActiveUsers = (user: User[]): User[] => {
  const activeUsers: User[] = user.filter((u) => u.isActive);

  return activeUsers;
};

const result = getActiveUsers(users);
console.log(result);
*/

/*
📝 Question (Medium)

You’re working with user profiles.

Create an interface Profile with the following fields:

id (number)

name (string)

email (string)

role (string)

Write a function getEmailsByRole that:

Takes an array of Profile objects and a role string as parameters.

Returns an array of email strings for all users with that role.

Test your function with a sample array of at least 4 profiles, where multiple users share the same role.

// Data structure
interface profile {
  id: number;
  name: string;
  email: string;
  role: string;
}

// DataSet
const dorothy: profile = {
  id: 52,
  name: "dorothy",
  email: "dorothy.email",
  role: "mother",
};
const nkiru: profile = {
  id: 54,
  name: "nkiru",
  email: "nkiru.email",
  role: "aunty",
};
const nnabuife: profile = {
  id: 48,
  name: "nnabuife",
  email: "nnabuife.email",
  role: "uncle",
};
const chinedu: profile = {
  id: 50,
  name: "chinedu",
  email: "chinedu.email",
  role: "uncle",
};
const isidore: profile = {
  id: 56,
  name: "isidore",
  email: "isidore.email",
  role: "uncle",
};

const fams: profile[] = [dorothy, nkiru, nnabuife, chinedu, isidore];

const getEmailsByRole = (
  profiles: profile[],
  role: string
): string[] | string => {
  return profiles.filter((p) => p.role === role).map((p) => p.email);
};

const result = getEmailsByRole(fams, "uncle");
console.log(result);
*/

/*
📝 Question (Medium)

You’re building a small inventory system for a store.

Create an interface Product with the following fields:

id (number)

name (string)

price (number)

inStock (boolean)

Write a function getAffordableInStockProducts that:

Takes an array of Product objects and a maxPrice number as parameters.

Returns a new array of product names that are in stock and have a price less than or equal to maxPrice.

Test the function with a sample array of at least 5 products with varying prices and stock availability.
*/

interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

const chess: Product = {
  id: 1,
  name: "chess_board",
  price: 4000,
  inStock: true,
};
const basketball: Product = {
  id: 1,
  name: "basketball",
  price: 200,
  inStock: false,
};
const badmilton: Product = {
  id: 1,
  name: "badmilton",
  price: 200,
  inStock: true,
};
const snooker: Product = {
  id: 1,
  name: "snooker_board",
  price: 300,
  inStock: true,
};
const football: Product = {
  id: 1,
  name: "football",
  price: 300,
  inStock: true,
};

const products: Product[] = [football, chess, snooker, basketball, badmilton];

const getAffordableInStockProducts = (
  products: Product[],
  maxprice: number
): string[] => {
  return products
    .filter((p) => p.inStock && p.price <= maxprice)
    .map((p) => p.name);
};

const results = getAffordableInStockProducts(products, 30000);
console.log(results);
