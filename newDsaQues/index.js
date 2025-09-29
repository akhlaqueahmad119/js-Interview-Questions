const data = [
  { id: 1, group: "A" },
  { id: 2, group: "B" },
  { id: 3, group: "A" },
];

//output =   {
            //  A: [ { id: 1, group: 'A' }, { id: 3, group: 'A' } ],
            //  B: [ { id: 2, group: 'B' } ]
            //   }

function fun(data) {
  if (data.length === 0) return null;
  let obj = {};
  for (let element of data) {
    if (obj[element.group]) {
      obj[element.group].push(element);
    } else {
      obj[element.group] = [element];
    }
  }
  return obj;
}

console.log(fun(data));


// sort the array by name.


const data1 = [
  { id: 1, name: 'John' },
  { id: 2, name: 'Alice' }
];

// output: [ { id: 2, name: 'Alice' }, { id: 1, name: 'John' } ]

function sortByName(data){
    return data.sort((a,b)=> a.name.localeCompare(b.name))
}
console.log(sortByName(data1))


// Fibonacci Sequence

// Input: 6 → Output: 8 (0, 1, 1, 2, 3, 5, 8)

function fabonacii(data){
    let a = 0,b=1
    let arr = [0,1]
    for(let i = 1;i<data;i++){
        // let c = a+b;
        //   a = b  // 
        //   b = c
          arr.push(arr[i-1]+arr[i])
    }
    return arr
}

console.log(...fabonacii(6))


//////
const input = [
  "cat",
  "tree",
  "he",
  "sun",
  "apple",
  "bat",
  "house",
  "go",
  "wind",
  "train",
  "at",
  "dog",
  "planet",
];

// output = [
//   ["at", "go", "he"],
//   ["cat", "dog", "bat", "sun"],
//   ["tree", "wind"],
//   ["apple", "house", "train"],
//   ["planet"]
// ]

function fun(input) {
  let obj = {};
  for (let element of input) {
    let length = element.length;
    if (obj[length]) {
      obj[length].push(element);
    } else {
      obj[length] = [element];
    }
  }
  return Object.values(obj);
}

console.log(fun(input));



let input1 = "swiss";
// Output: 'w'

function unique(input) {
  for (let i = 0; i < input.length; i++) {
    if (input.lastIndexOf(input[i]) === input.indexOf(input[i]))
      return input[i];
  }
}
console.log(unique(input1));
