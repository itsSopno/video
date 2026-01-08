// problem number 1 - reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}


reverseString("nice");

// problem number 2 - count vowels
function countVowels(str) {
  let vowels = "aeiou";
  let count = 0;

  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}


countVowels("programming-hero"); 
// problem number 3 -check for palindrome
function isPalindrome(str) {
  let reversed = str.split("").reverse().join("");
  return str === reversed;
}

// Examples
isPalindrome("madam"); 
isPalindrome("sir"); 

// problem number 4 
function findMax(arr) {
  return Math.max(...arr);
}


findMax([5, 1, 9, 3]); 

// problem number 4 - remove duplkicates from array 
function removeDuplicates(arr) {
  return [...new Set(arr)];
}


removeDuplicates([1, 2, 2, 3, 4, 4]); 

// problem number 5 
function removeDuplicates(arr) {
  return [...new Set(arr)];
}


removeDuplicates([1, 2, 2, 3, 4, 4]);

// problem number 6 
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}


sumArray([1, 2, 3, 4]); 

// problem 7 
function findEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}


findEvenNumbers([1, 2, 3, 4, 5, 6]); 

// problem number 8
function capitalizeWords(str) {
  return str
    .split(" ")
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}


capitalizeWords("hello Bangladesh"); 

// problem number 9
function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}


factorial(5); 

// problem number 10 -pingpobng challange
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}


pingPong();
