//returning a dish
function placeOrder(dish){
    let promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            if(!dish){
                reject("Error: no dish detected");
            } else {
                resolve("Order confirmation for " + dish );
            }
        }, 1000)
    });
    return(promise);
}

placeOrder("Chicken").then((result) => {
    console.log(result);
});

function prepareFood(item){
    let promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            if(item){
                resolve(`Prepared ${item}`);
            } else {
                reject("Order failed: No item specified");
            }
        }, 500);
    });
    return promise;
}

prepareFood("Salsbury Steak").then((result) => {
    console.log(result);
})