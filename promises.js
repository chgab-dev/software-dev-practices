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
    })
    return(promise);
}

placeOrder("Chicken").then((result) => {
    console.log(result);
})