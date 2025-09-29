// function curr(a) {
//   return function (b) {
//     return function (c) {
//       return a+b+c
//     }
//   }
// }

// console.log(curr(2)(3)(4))

function memoiseFetchUser() {
  const cache = new Map();

  return async function () {
    if (cache.has("users")) {
      return cache.get("users");
    }
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    cache.set("users", data);
    return data;
  };
}

const data = memoiseFetchUser();
data().then((data)=>console.log(data))