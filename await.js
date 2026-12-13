//understanding awaits, how it pauses execution until promise arrives
function wait(ms){
    return new Promise ((resolve) => setTimeout(resolve, ms))
}

async function sayHello(){
    console.log("Startng...");
    await wait(2000);
    console.log("Hello, world!")
}

//Pass the resolved value of one await into the next step.
function getUser(){
    return new Promise((resolve) => {
        setTimeout(() => resolve({id: 101, name: "Alex"}), 1100)
    });
}

function getPosts(userId){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([`Post 1 by ${userId}`, `Post 2 by ${userId}`]);
        }, 1000);
    })
}

async function displayUserPosts(){
    let userDetail = await getUser();
    let userId = userDetail.id;
    let userPosts = await getPosts(userId);

    console.log(userPosts[0], userPosts[1])

}

displayUserPosts();