/*interface design {
  name: string;
  salary: number;
  age: number;
}

const arnoldData: design = {
  name: "arnold",
  salary: 45000,
  age: 24,
};

function adder(data: { name: string; salary: number | string; age: number }) {
  return data.salary;
}

const result: number | string = adder(arnoldData);
console.log(result);
*/

/* August 10
 Practice Exercises
Basic async/await:
Write a function waitAndPrint that waits for 2 seconds, then prints "Done waiting".

Error handling:
Create a function getUserData that returns a user object after 1 second, but throws an error if userId is negative.

Parallel requests:
Simulate two API calls with Promise.all and print both results.


async function waitAndPrint(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Done waiting");
    }, 2000);
  });
}

async function main() {
  await waitAndPrint();
}

main();

//Q2
interface design {
  name: string;
  userId: number;
  age: number;
}
const data: design = { name: "arnold", userId: 4, age: 24 };

async function getUserData(data: design): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (data.userId < 0) {
        throw Error;
      } else {
        resolve("data");
      }
    }, 1000);
  });
}

async function mainn() {
  try {
    await getUserData(data);
  } catch (err) {
    console.error(err);
  }
}

mainn();

//Q3
async function call1(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("done");
    }, 1000);
  });
}
*/
const date = new Date();
const mDate = new Date(2025, 9, 12);
const stringDate = new Date("2023-12-19T23:45:00");

stringDate.setDate(stringDate.getDate());
console.log(stringDate, stringDate.getDay());
