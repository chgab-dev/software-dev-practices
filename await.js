//understanding awaits, how it pauses execution until promise arrives
function wait(ms){
    return new Promise ((resolve) => setTimeout(resolve, ms))
}

async function sayHello(){
    console.log("Startng...");
    await wait(2000);
    console.log("Hello, world!")
}

sayHello();