for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log(i);
  }
}


let num = 987654;
let count1 = 0;

while (num > 0) {
  count1++;
  num = Math.floor(num / 10);
}
console.log(count1);


//sum of digits
let num1 = 1234;
let sum = 0;

while (num1 > 0) {
  sum += num1 % 10;
  num1 = Math.floor(num1 / 10);
}
console.log(sum);


//print character of a string
let str1 = "Murali";
for (let ch of str1) {
  console.log(ch);
}

//count uppercase of letters
let str2 = "JaVaScRiPt";
let count2= 0;

for (let ch of str2) {
  if (ch >= "A" && ch <= "Z") {
    count2++;
  }
}
console.log(count2);

//smalest numberin a array
let arr1 = [25, 10, 5, 40, 15];
let small = arr1[0];

for (let i = 1; i < arr1.length; i++) {
  if (arr1[i] < small) {
    small = arr1[i];
  }
}
console.log(small);


//print square of a numbers
for (let i = 1; i <= 10; i++) {
  console.log(i * i);
}


//create new array with double values
let arr2 = [12, 24, 26, 48];
let newArr1 = [];

for (let num of arr2) {
  newArr1.push(num * 2);
}
console.log(newArr1);

//count words in sentence
let str3 = "I love JavaScript programming";
let words = str3.split(" ");
console.log(words.length);


//find second largest number
let arr3 = [10, 25, 40, 5, 30];
let first = 0, second = 0;

for (let num of arr3) {
  if (num > first) {
    second = first;
    first = num;
  } else if (num > second && num != first) {
    second = num;
  }
}   
console.log(second);


//print index and value
let arr4 = [100, 200, 300];
for (let i in arr4) {
  console.log(i, arr4[i]);
}


//count occurance of a specific value
let arr5 = [5, 3, 7, 7, 5, 7];
let count = 0;

for (let num of arr5) {
  if (num === 7) count++;
}
console.log(count);

//reverse a string
let str4 = "hello";
let rev = "";

for (let i = str4.length - 1; i >= 0; i--) {
  rev += str4[i];
}

console.log(rev);


//1 to 100 except multiple of 4
for (let i = 1; i <= 20; i++) {
  if (i % 4 !== 0) {
    console.log(i);
  }
}


//uppercase
let str5 = "javascript";
let result = "";

for (let ch of str5) {
  result += String.fromCharCode(ch.charCodeAt(0) - 32);
}
console.log(result);


//object keys
let student = {name: "Murali", age: 25, city: "Chennai"};
for (let key in student) {
  console.log(key);
}


//object values
for (let key in student) {
  console.log(student[key]);
}


//remove negatives
let arr6 = [5, -3, 8, -1, 10];
let newArr2= [];

for (let num of arr6) {
  if (num > 0) newArr2.push(num);
}

console.log(newArr2);


//fibonnacei series
let arr7 = [5, -3, 8, -1, 10];
let newArr3 = [];

for (let num of arr7) {
  if (num > 0) newArr3.push(num);
}
console.log(newArr3);


//check if array is  sorted or not
let arr8 = [5, 10, 15, 20];
let sorted = true;

for (let i = 0; i < arr8.length - 1; i++) {
  if (arr8[i] > arr8[i + 1]) {
    sorted = false;
  }
}

console.log(sorted);
