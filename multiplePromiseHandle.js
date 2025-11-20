// timeout wrapper for any async function
const withTimeout = (promise, ms) => {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("API Timeout"));
    }, ms);

    promise
      .then((res) => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
};

// fake third-party API call
const thirdPartyAPI = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject("Third-party API failed"), 5000);
  });
};

// other normal async functions
const task1 = async () => "Task 1 done";
const task2 = async () => "Task 2 done";

async function handlePromises() {
  const promises = [
    task1(),
    task2(),
    withTimeout(thirdPartyAPI(), 2000)  // apply timeout
  ];

  const results = await Promise.allSettled(promises);

  console.log(results);
}

handlePromises();
