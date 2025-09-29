// const inp = document.getElementById('name')
// Debouncing is a concept in javascript which is use to delay any code or function exectution for a particular time.

// function debounce() {
//   let id;
//   return (func, delay) => {
//       clearTimeout(id);
//        id = setTimeout(func, delay);
//   };
// };

// const foo = () => {
//     console.log('foo has clicked!!!')
// }
// let result = debounce()

// inp.addEventListener('input', (e) => {
//   // setTimeout(foo,2000)
//   console.log('object')
//     result(foo, 2000);
// })

// function debouncing() {
//   let id;
//   return (fun,delay) => {
//     clearTimeout(id)
//     id = setTimeout(fun,delay)
//   }
// }
// const fun = () => {
//   console.log("Debounce is Working !!")
// }
// const data = debouncing()
// inp.addEventListener("input", () => {
//   data(fun,3000)
// })


// function debounce(fun, delay) {
//   let id;
//   return function (...arg) {
//     clearTimeout(id);
//     id = setTimeout(() => {
//       fun(...arg);
//     }, delay);
//   };
// }
// const data = debounce(fun, 5000);

// function fun(arg) {
//   console.log("debouncing is Working...", arg);
// }
// inp.addEventListener("input", () => {
//   data("I am Akhlaque Ahmad");
// });


// function debounce(fun, delay) {
//   let id;
//   return function (...arg) {
//     clearTimeout(id)
//     id = setTimeout(() => {
//          fun(...arg)
//     },delay)
//  }
// }
// function fun(arg) {
//   console.log("Debouncing is Working !!!",arg)
// }
// const data = debounce(fun, 2000)

// inp.addEventListener("input", () => {
//   data("hi bro")
// })

const inp = document.getElementById('name')
function debounce(fn, delay) {
let id;
  return function (...args) {
    console.log(args)
      clearTimeout(id)
    id = setTimeout(() => {
      fn(...args)
  },delay)
  }
}
const fn = (f) => {
  console.log("Debouncing is calling !!!"+ f)
}
const data = debounce(fn,2000)
inp.addEventListener("input", (e) => {
  const value = e.target.value
data(value)
})