// 2. Check palindrome string

// function pallindrome(str){
//     return str.split("").reverse().join("") === str
// }
// console.log(pallindrome("madam"))

function pallindrome(str) {
  let data2 = "";
  for (let element of str) {
    data2 = element + data2;
  }
  return data2 === str;
}
console.log(pallindrome("madam"));


/////

// 2. Longest word in a sentence

const data = "I love programming in JavaScript";

function longestWord(data) {
  //     let longestWord = 0;
  //     let str = ""
  // for(let element of data.split(" ")){
  //      if(element.length >longestWord ){
  //          longestWord = element.length
  //          str = element
  //      }
  // }
  //     return str
  return data
    .split(" ")
    .reduce((acc, curr) => (curr.length > acc.length ? curr : acc), "");
}

console.log(longestWord(data));


///
// 2. Check palindrome string

function isPalindrome(str) {
    const reversed = str.split('').reverse().join('');
    return str === reversed;
}

// 3. Remove duplicates from an array

const arr = [1, 2, 3, 2, 4, 3, 5];

// function removeDuplicate(arr) {
//   return [...new Set(arr)];
// }

// console.log(removeDuplicate(arr));

function removeDuplicate(arr) {
  let data = [];
  for (let element of arr) {
    if (!data.includes(element)) {
      data.push(element);
    }
  }
  return data;
}

console.log(removeDuplicate(arr));
