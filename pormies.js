// /******************************************************************************************
//  ===========================
//  NODE.JS PROMISE CHEATSHEET
//  ===========================

//  THIS FILE IS A MEMORY LOCK 🔒
//  Read this whenever async / promises feel confusing.

//  -----------------------------------------------------------------------------------------
//  CORE IDEA (VERY IMPORTANT):
//  -----------------------------------------------------------------------------------------
//  - JavaScript itself only gives Promise
//  - Libraries (DB, ORM, HTTP, FS) RETURN promises
//  - You DO NOT create promises manually in production
//  - You mostly CONSUME promises using async / await

//  Promise states:
//    - pending    → async work is running
//    - fulfilled  → success (value)
//    - rejected   → failure (error)

//  await = "pause until promise settles"
// ******************************************************************************************/


// /******************************************************************************************
//  1️⃣ await  (USED EVERYWHERE)
//  -----------------------------------------------------------------------------------------
//  - You will use this on EVERY DB call, API call, file read
//  - This is the MAIN async tool in Node.js
// ******************************************************************************************/

// const user = await db.user.findById(id);
// // Meaning:
// // "Wait here until the database finishes and gives me the user"


// /******************************************************************************************
//  2️⃣ try / catch  (ERROR HANDLING)
//  -----------------------------------------------------------------------------------------
//  - If ANY awaited promise rejects → control jumps to catch
//  - Replaces .catch() and callback error handling
// ******************************************************************************************/

// try {
//   const user = await db.user.findById(id);
//   const orders = await db.orders.findByUser(id);
// } catch (err) {
//   // DB error, network error, timeout, etc.
//   console.error(err);
// }


// /******************************************************************************************
//  3️⃣ Promise.all  (MOST IMPORTANT METHOD 🔥🔥🔥)
//  -----------------------------------------------------------------------------------------
//  WHEN TO USE:
//  - Multiple async operations
//  - They do NOT depend on each other
//  - You want SPEED (parallel execution)

//  WHY:
//  - Sequential await = slow
//  - Promise.all = fast (parallel)
// ******************************************************************************************/

// // ❌ BAD (slow, sequential)
// const user1 = await db.user.findById(id);
// const orders1 = await db.orders.findByUser(id);

// // ✅ GOOD (fast, parallel)
// const [user2, orders2] = await Promise.all([
//   db.user.findById(id),
//   db.orders.findByUser(id)
// ]);

// /*
//  Mental model:
//  - Promise.all = AND condition
//  - ALL must succeed
//  - If ONE fails → throws error
// */


// /******************************************************************************************
//  4️⃣ Promise.allSettled  (PARTIAL FAILURE IS OK)
//  -----------------------------------------------------------------------------------------
//  WHEN TO USE:
//  - Cleanup tasks
//  - Logging
//  - Side-effects
//  - Background work
//  - You DON'T want one failure to stop others
// ******************************************************************************************/

// const results = await Promise.allSettled([
//   cache.delete(userId),
//   emailService.sendGoodbye(userId),
//   analytics.track("user_deleted")
// ]);

// /*
//  Result format:
//  [
//    { status: "fulfilled", value: ... },
//    { status: "rejected", reason: ... }
//  ]

//  Mental model:
//  - "Do everything"
//  - "Tell me what failed"
// */


// /******************************************************************************************
//  5️⃣ Promise.any  (FIRST SUCCESS WINS)
//  -----------------------------------------------------------------------------------------
//  WHEN TO USE:
//  - Multiple data sources
//  - Fallback logic
//  - High availability
// ******************************************************************************************/

// const config = await Promise.any([
//   redis.get("config"),
//   db.config.findOne(),
//   fetchBackupConfig()
// ]);

// /*
//  Mental model:
//  - OR condition
//  - At least ONE must succeed
//  - Fails only if ALL fail
// */


// /******************************************************************************************
//  6️⃣ Promise.race  (TIMEOUTS / FASTEST WINS)
//  -----------------------------------------------------------------------------------------
//  WHEN TO USE:
//  - External APIs
//  - Prevent hanging requests
//  - Timeouts
// ******************************************************************************************/

// function timeout(ms) {
//   return new Promise((_, reject) => {
//     setTimeout(() => reject(new Error("Timeout")), ms);
//   });
// }

// await Promise.race([
//   fetch("https://external-api.com"),
//   timeout(3000)
// ]);

// /*
//  Mental model:
//  - First promise to settle wins
//  - Can be success OR failure
// */


// /******************************************************************************************
//  WHAT YOU ALMOST NEVER DO IN REAL NODE.JS
//  -----------------------------------------------------------------------------------------
//  These exist, but you rarely write them yourself:

//  ❌ new Promise()
//  ❌ .then().then().catch()
//  ❌ manual resolve / reject
//  ❌ callback-based async code

//  WHY:
//  - Libraries already create promises
//  - async/await is cleaner
// ******************************************************************************************/


// /******************************************************************************************
//  REAL PRODUCTION PATTERN (THIS IS 90% OF BACKEND CODE)
//  -----------------------------------------------------------------------------------------
// ******************************************************************************************/

// async function handler(req, res) {
//   try {
//     const [user, orders] = await Promise.all([
//       db.user.findById(req.params.id),
//       db.orders.findByUser(req.params.id)
//     ]);

//     res.json({ user, orders });
//   } catch (err) {
//     res.status(500).json({ error: "Something failed" });
//   }
// }


// /******************************************************************************************
//  FINAL MEMORY LOCK 🔒 (READ THIS ONLY)
//  -----------------------------------------------------------------------------------------
//  - Promises represent async state
//  - await reads that state
//  - try/catch handles failure
//  - Promise.all gives performance
//  - Promise.allSettled gives safety
//  - Promise.any gives fallback
//  - Promise.race gives protection

//  THAT'S IT.
//  NOTHING ELSE MATTERS FOR 90% OF NODE.JS WORK.
// ******************************************************************************************/
