
const unstableAPI = () => {
    return new Promise((resolve, reject) => {
        console.log("unStableAPI function called");
        // create random failure here
        const fail = Math.random() < 0.5;
        //console.log("fail val ",fail)
        setTimeout(() => {
            if (fail)
                reject("External API failed")
            else
                resolve("External API success");
        }, 1000);
    });
}

module.exports = { unstableAPI }