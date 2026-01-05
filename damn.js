// -------------------------------
// Example: Understanding async / await, Promise.all, and the event loop
// -------------------------------

// Fake async APIs (simulate network calls using timers)
function api1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("API 1 finished (3s)");
    }, 3000);
  });
}

function api2() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("API 2 finished (5s)");
    }, 5000);
  });
}

function api3() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("API 3 finished (2s)");
    }, 2000);
  });
}

// -------------------------------
// MAIN ASYNC FUNCTION
// -------------------------------
async function getData() {
  // This runs immediately, synchronously
  console.log("Start fetching all APIs");

  try {
    /*
      IMPORTANT CONCEPT:

      - Calling api1(), api2(), api3() STARTS them immediately
      - All timers begin at the SAME TIME (t = 0)
      - JS does NOT wait here
      - These functions return PROMISE objects instantly
    */

    const p1 = api1();
    const p2 = api2();
    const p3 = api3();

    /*
      Promise.all:
      - Takes an array of promises
      - Runs them CONCURRENTLY (not threads, just async waiting)
      - The event loop keeps running
      - This function is PAUSED until ALL promises resolve
      - Total wait time = MAX duration (here: 5 seconds)
    */
    const [data1, data2, data3] = await Promise.all([p1, p2, p3]);

    /*
      Execution resumes ONLY after:
      - api3 resolved at 2s
      - api1 resolved at 3s
      - api2 resolved at 5s (last one)
    */

    console.log(data1); // API 1 finished (3s)
    console.log(data2); // API 2 finished (5s)
    console.log(data3); // API 3 finished (2s)

  } catch (error) {
    /*
      Error handling:
      - If ANY promise rejects
      - Promise.all rejects immediately
      - Control jumps here
    */
    console.error("Something failed:", error);
  }

  // This runs after everything above is done
  console.log("All APIs handled");
}

// Call the async function
getData();

/*
  VERY IMPORTANT NOTES (MENTAL MODEL):

  1. JavaScript is SINGLE-THREADED
     - No threads are created here

  2. async / await does NOT block JS
     - It only pauses THIS function
     - The event loop keeps running

  3. Timers do NOT reset
     - Time starts at t = 0 for all async tasks
     - await just decides WHEN we read the result

  4. This is CONCURRENCY, not PARALLELISM
     - Parallel waiting, not parallel execution

  5. Promise.all is the JS version of:
     - Python: asyncio.gather(...)
*/

// Promise.all(promises) – waits for all promises to resolve and returns an array of their results. If any of the given promises rejects, it becomes the error of Promise.all, and all other results are ignored.

// Promise.allSettled(promises) (recently added method) – waits for all promises to settle and returns their results as an array of objects with: status: "fulfilled" or "rejected" value (if fulfilled) or reason (if rejected).

// Promise.race(promises) – waits for the first promise to settle, and its result/error becomes the outcome.

// Promise.any(promises) (recently added method) – waits for the first promise to fulfill, and its result becomes the outcome. If all of the given promises are rejected, AggregateError becomes the error of Promise.any.

// Promise.resolve(value) – makes a resolved promise with the given value.

// Promise.reject(error) – makes a rejected promise with the given error. Of all these, Promise.all is probably the most common in practice.

