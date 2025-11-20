const { unstableAPI } = require("./fakeService");

const withTimeOut = (promise, ms) => {

    return new Promise((resolve, reject) => {
        console.log("==== withTimeOut function called===")
        const timer = setTimeout(() => reject("Request TimeOut"), ms);

        promise
            .then((res)=>{
                clearTimeout(timer);
                resolve(res);
            })
            .catch((err)=>{
                clearTimeout(timer);
                reject(err);
            });
    });
}

async function callService() {
    console.log("callService function called");
    try {
        const result= await withTimeOut(unstableAPI(),500);
        console.log("result : ",result);
    } catch (err) {
        console.log("TimeOut Error : ",err);
    }
}

callService();