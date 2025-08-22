/*
Here's a Hard TypeScript problem for you, combining Generics, Union Types, Type Narrowing, and Async/Await:

 You are building a data fetching utility that works with multiple resource types.
 

type User = { id: number; name: string; email: string };
type Post = { id: number; title: string; content: string; authorId: number };
type Resource = "users" | "posts";

interface FetchResult<T> {
  data: T[];
  error?: string;
}


 * Task:
 * 1. Implement a generic function `fetchResource<T>` that:
 *    - Accepts a `resource: Resource` and returns a Promise<FetchResult<T>>
 *    - Uses a mocked fetch (you can simulate with a Promise that resolves)
 * 2. The function should narrow the type based on `resource`:
 *    - If `resource` is "users", T should be `User`
 *    - If `resource` is "posts", T should be `Post`
 * 3. Implement type-safe handling of the result:
 *    - If `error` exists, log it
 *    - Otherwise, log each item differently depending on whether it's a User or Post
 

async function fetchResource<T>(resource: Resource): Promise<FetchResult<T>> {
  // Your logic here: simulate fetching and returning typed data
}

// Example usage:
// const users = await fetchResource<User>("users");
// const posts = await fetchResource<Post>("posts");
*/
