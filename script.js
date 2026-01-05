// --------------------------
// 1️⃣ Creating a Promise
// --------------------------

// Technical: A Promise represents a value that may be available now, later, or never.
// It has 3 states: pending → fulfilled → rejected
// The executor function runs immediately upon Promise creation.
const p = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise resolved!");
  }, 3000); // simulate 3s async operation
});

// Simple: Think of a Promise as a “box” that will eventually be filled with a value.

// --------------------------
// 2️⃣ Async function
// --------------------------

// Technical: async function always returns a Promise automatically.
async function getData() {
  // Technical: await pauses this function until the awaited Promise resolves.
  // Event loop keeps running other tasks; async function itself is paused.
  const value = await p;
  return value; // JS wraps this automatically in a Promise
}

// Simple: async function = a worker that can pause at await.  
// await = “pause here until my box (promise) is full, then continue.”

// --------------------------
// 3️⃣ Using async function
// --------------------------

// Technical: Calling an async function immediately returns a Promise.
getData()
  .then(res => console.log(res)) // runs when promise is fulfilled
  .catch(err => console.log(err)); // runs if promise is rejected

// Simple: You can attach `.then` and `.catch` to handle the value or error.
// Modern JS prefers async/await inside another async function for readability.

// --------------------------
// 4️⃣ Sequential await
// --------------------------

const api1 = new Promise(resolve => setTimeout(() => resolve("API 1 data"), 3000));
const api2 = new Promise(resolve => setTimeout(() => resolve("API 2 data"), 5000));
const api3 = new Promise(resolve => setTimeout(() => resolve("API 3 data"), 2000));

async function fetchSequential() {
  console.log("Start fetching APIs...");

  // Technical: await pauses the function until the promise resolves.
  // Other tasks continue running; timers count independently.
  const data1 = await api1;
  console.log(data1); // prints after 3s
  debugger; // inspect call stack and value

  const data2 = await api2;
  console.log(data2); // prints after 5s from start
  debugger;

  const data3 = await api3;
  console.log(data3); // prints immediately if already resolved
  debugger;

  console.log("All done!");
}

// Simple: Sequential await = “wait for each box in order, even if some boxes fill earlier.”

fetchSequential();

// --------------------------
// 5️⃣ Key behind-the-scenes points
// --------------------------

// 1. Promise timers start immediately at creation (0s), not when awaited
// 2. await pauses only the async function, not the event loop
// 3. Sequential await logs in code order, not in actual resolution order
// 4. Event loop continues running other tasks while async function is paused
// 5. JS never blocks the whole program; async operations are non-blocking

// --------------------------
// 6️⃣ Common misconceptions
// --------------------------

// ❌ Await resets the timer → NO, it only pauses the function
// ❌ JS “waits” globally → NO, only the async function pauses
// ❌ setTimeout is needed in production → NO, only for simulation or retries
