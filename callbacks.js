function callTheCallback(name, callback){
    console.log("Hello " + name + ",");
    callback();
}

function whatsUp(){
    console.log("What's up?")
}

callTheCallback("Christian", whatsUp);

