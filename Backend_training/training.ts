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
};

const date = new Date();
const mDate = new Date(2025, 9, 12);
const stringDate = new Date("2023-12-19T23:45:00");

stringDate.setDate(stringDate.getDate());
console.log(stringDate, stringDate.getDay());
*/

// August 11
// You’re creating a small to-do list app.
// Your task:
//
// 1. Create a typed variable `tasks` that stores an array of task names (strings only).
// 2. Add at least 3 tasks to the array.
// 3. Write a function `listTasks` that takes this array as a parameter
//    and logs each task with its position number (starting at 1).
//
// Example output:
// 1. Buy groceries
// 2. Clean desk
// 3. Finish TypeScript homework

/*const tasks: string[] = [
  "Get some groceries",
  "Buy some fuel",
  "visit my friend",
  "Play some basketball in the evening.",
];

function listTasks(array: readonly string[]): void {
  for (let [index, value] of array.entries()) {
    console.log(`${index + 1}. ${value}`);
  }
}

listTasks(tasks);*/

// You’re building a mini calculator utility.
// Your task:
//
// 1. Write a TypeScript function `addNumbers` that:
//    - Takes two numbers as parameters (with explicit type annotations).
//    - Returns their sum (typed return).
//
// 2. Create another function `multiplyNumbers` that:
//    - Takes two numbers as parameters.
//    - Returns their product.
//
// 3. Call both functions with sample values and log the results.
//
// Example output:
// Sum: 7
// Product: 12

/*function addNumbers(num1: number, num2: number): number {
  return num1 + num2;
}

function multiplyNumbers(num1: number, num2: number): number {
  return num1 * num2;
}

const number1 = 4;
const number2 = 5;

const addition = addNumbers(number1, number2);
const multiplied = multiplyNumbers(number1, number2);

console.log(`Sum: ${addition}`);
console.log(`Product: ${multiplied}`);


// Backend core concept training (entry file "app.js")
import dotenv from "dotenv";
import helmet from "helmet";
import express, { Request, Response, NextFunction } from "express";
const app = express();
import rateLimit from "express-rate-limit";
import cors from "cors";
import mongosanitize from "express-mongo-sanitize";
import xss from "xss-clean";
import hpp from "hpp";
import compression from "compression";
import morgan from "morgan";

// Environmental variable configuration.
dotenv.config({ path: "./env" });

// Applying cross origin request
app.use(cors());

// Applying Security middleware.
app.use(helmet());

// Applying rateLimit
app.use(
  rateLimit({
    max: 100,
    windowMs: 3000,
    message: "Too many request apply later",
  })
);

// Enabling Body parser
app.use(express.json({ limit: "10kb" }));

// Data sanitization
app.use(mongosanitize());
app.use(xss());
app.use(hpp());

// Enabling compression
app.use(compression());

// Enabling logging mechanism
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
} else {
  app.use(morgan("combined"));
}

// Test route
app.get("/test", (req: Request, res: Response, next: NextFunction) => {
  res.send({
    message: "application running...",
  });
});

app.use(globalerrorhandler);

// Starting the server
const port = process.env.PORT;
app.listen(port, () => {
  console.log(`App running on port ${port}`);
});

// Error handling
// CatchAsync
export default (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  };
};
*/
//AppError handler
class AppError extends Error {
  statusCode: number;
  status: "fail" | "error";
  isOperational: boolean;

  constructor(statusCode: number, message: string) {
    super(message);

    (this.statusCode = statusCode),
      (this.status = statusCode.toString().startsWith("4") ? "fail" : "error");
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

//Global error handler
interface ErrorStr extends Error {
  statusCode?: number;
  status?: "fail" | "error";
  isOperational: boolean;
}

const sendErrorDev = (res: Response, error: ErrorStr) => {
  res.status(error.statusCode).json({
    status: error.status,
    message: error.message,
    error,
    stack: error.stack,
  });
};

const sendErrorProd = (res: Response, error: ErrorStr) => {
  res.status(error.statusCode).json({
    status: error.status,
    message: error.message,
  });
};

// Preserve prototype for instanceof checks
function cloneError(err: ErrorStr): ErrorStr {
  const cloned = Object.create(Object.getPrototypeOf(err));
  Object.assign(cloned, err);
  return cloned;
}

export default (
  err: ErrorStr,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const error = cloneError(err);

  error.statusCode = err.statusCode ?? 500;
  error.status = err.status ?? "fail";

  if (process.env.NODE_ENV === "development") {
    sendErrorDev(res, error);
  } else {
    sendErrorProd(res, error);
  }
};
