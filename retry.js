// retry.js
const { unstableApi } = require("./fakeService");

async function retryWithBackoff(fn, retries = 5) {
  let delay = 1000; // start delay 200ms

  for (let i = 1; i <= retries; i++) {
    try {
      return await fn();
    } catch (err) {
      console.log(`Attempt ${i} failed. Retrying in ${delay}ms...`);
      await new Promise((res) => setTimeout(res, delay));
      delay *= 2; // exponential increase
    }
  }

  throw "All retries failed!";
}

(async () => {
  try {
    const result = await retryWithBackoff(unstableApi);
    console.log("API Result:", result);
  } catch (err) {
    console.log("Final Error:", err);
  }
})();
