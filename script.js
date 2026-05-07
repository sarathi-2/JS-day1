// Section 1: Variables

var a = 10;
a = 15;
console.log("1:", a); // 15

let b1 = 20;
// let b1 = 30;  Error (cannot redeclare)

const c = 50;
console.log("3",c); // 50

const x = 10;
// x = 20;  Error (cannot reassign)

var p = 5;
var p = 10;
console.log("5:", p); // 10

let q = 25;
q = q + 10;
console.log("6:", q); // 35

const r = 7;
console.log("7:", r + 3); // 10

var a2 = 10; // correct keyword example


//  Section 2: Console Methods

console.log("9: Normal output");
console.warn("10: Warning message");
console.error("11: Error message");
// console.clear(); // clears console


//  Section 3: Data Types

let a3 = "hello";
console.log("13:", typeof a3); // string

let b3 = 100;
console.log("14:", typeof b3); // number

let c3 = false;
console.log("15:", typeof c3); // boolean

let d;
console.log("16:", d); // undefined

console.log("17:", typeof null); // object

console.log("18:", Number("25")); // 25


// Section 4: Arrays

let fruits = ["apple", "banana", "mango"];

let arr1 = ["a", "b", "c"];
console.log("20:", arr1[1]); // b

let arr2 = ["x", "y", "z"];
console.log("21:", arr2[arr2.length - 1]); // z

console.log("22:", arr2[0]); // first element

let arr3 = ["apple", "banana"];
console.log("23:", arr3.length); // 2

arr3.push("orange");
console.log("24:", arr3); // added element


// Section 5: Objects

let obj1 = { name: "SARATHI", age: 25 };

let obj2 = { name: "SARATHI" };
console.log("26:", obj2.name); // Naveen

let obj3 = {
  fruits: ["apple", "banana"]
};
console.log("27:", obj3.fruits[1]); // banana

console.log("28:", obj3.fruits[obj3.fruits.length - 1]); // last element


// Section 6: Arithmetic Operators

console.log("29:", 5 + 3); // 8
console.log("30:", 10 % 3); // 1
console.log("31:", 2 ** 3); // 8
console.log("32:", 10 / 2); // 5


// Section 7: Increment / Decrement

let a4 = 5;
a4++;
console.log("33:", a4); // 6

let b4 = 5;
let c4 = b4++;
console.log("34:", b4, c4); // 6 5

let x4 = 5;
let y4 = ++x4;
console.log("35:", x4, y4); // 6 6

let m = 3;
let n = m--;
console.log("36:", m, n); // 2 3


// Section 8: Comparison & Logical

console.log("37:", 5 == "5");  // true
console.log("38:", 5 === "5"); // false
console.log("39:", true && false || true); // true


// Section 9: Ternary

5 > 3 ? console.log("40: Yes") : console.log("40: No");