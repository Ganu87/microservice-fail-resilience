const { unstableAPI } = require("./fakeService");

class CircuitBreaker {
    constructor(failureThreshold = 3, cooldownnTime = 5000) {
        this.failureCount = 0;
        this.failureThreshold = failureThreshold;
        this.cooldownnTime = cooldownnTime;
        this.state = "CLOSED";
        this.lastFailureTime = null;
    }

    async execFun(fn) {

        if(this.state === "OPEN"){
            const now = Date.now();
            console.log("=========================");
            console.log("now : ",now);
            console.log("this.lastFailureTime : ",this.lastFailureTime);
            console.log("now - this.lastFailureTime : ",now - this.lastFailureTime);
            console.log("this.cooldownnTime : ",this.cooldownnTime);
            console.log("=========================");
            if(now - this.lastFailureTime > this.cooldownnTime){
                this.state="HALF_OPEN";
            }else{
                throw "Circuit is OPEN - rejecting request";
            }
        }

        try {
                const result = await fn();
                this.failureCount=0;
                this.state="CLOSED";
                return result;
        } catch (err) {
            console.log("Error ",err);
            this.failureCount ++;
            if(this.failureCount >=this.failureThreshold){
                this.state="OPEN";
                this.lastFailureTime=Date.now()
            }
            throw err;
        }
    }
}

const breaker= new CircuitBreaker();

async function run() {
    try {
        const result = await breaker.execFun(unstableAPI);
        console.log("Success ",result);
    } catch (err) {
        console.log("ERROR : ",err)
    }
}

setInterval(run,1000);