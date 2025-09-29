// "Async/Await is just syntax sugar for Promises".

// async/await doesn’t create a new way of handling asynchronous operations.
// It’s simply a more readable and cleaner syntax built on top of Promises.

// Whatever you write using async/await, JavaScript internally converts it into Promise-based code.

// async makes a function return a promise.

// await pauses execution until promise resolves.




const url = "https://jsonplaceholder.typicode.com/todos";
async function asynFun(url) {
  try {
    const fatchData = await fetch(url);
    // console.log(fatchData);
    if (fatchData.status !== 200) {
      throw new Error("error is found");
    }
    const actualData = await fatchData.json();
    console.log(actualData);
  } catch (error) {
    console.log(error);
  }
}

asynFun(url);

function data() {
  console.log(arguments[0]);
}

data("akhlaq");
