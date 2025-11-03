// 11 - masala

// Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same.

// Consider the number of unique elements in nums to be k​​​​​​​​​​​​​​. After removing duplicates, return the number of unique elements k.

// The first k elements of nums should contain the unique numbers in sorted order. The remaining elements beyond index k - 1 can be ignored.

// Custom Judge:

// The judge will test your solution with the following code:

// int[] nums = [...]; // Input array
// int[] expectedNums = [...]; // The expected answer with correct length

// int k = removeDuplicates(nums); // Calls your implementation

// assert k == expectedNums.length;
// for (int i = 0; i < k; i++) {
//     assert nums[i] == expectedNums[i];
// }
// If all assertions pass, then your solution will be accepted.

// Example 1:

// Input: nums = [1,1,2]
// Output: 2, nums = [1,2,_]
// Explanation: Your function should return k = 2, with the first two elements of nums being 1 and 2 respectively.
// It does not matter what you leave beyond the returned k (hence they are underscores).
// Example 2:

// Input: nums = [0,0,1,1,1,2,2,3,3,4]
// Output: 5, nums = [0,1,2,3,4,_,_,_,_,_]
// Explanation: Your function should return k = 5, with the first five elements of nums being 0, 1, 2, 3, and 4 respectively.
// It does not matter what you leave beyond the returned k (hence they are underscores).

// var removeDuplicates = function (nums) {
//   if (nums.length === 0) return 0;

//   let k = 1;
//   for (let i = 1; i < nums.length; i++) {
//     if (nums[i] !== nums[i - 1]) {
//       nums[k] = nums[i];
//       k++;
//     }
//   }
//   return k;
// };
// console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));

// 12 - masala

// Given an integer array nums and an integer val, remove all occurrences of val in nums in-place. The order of the elements may be changed. Then return the number of elements in nums which are not equal to val.

// Consider the number of elements in nums which are not equal to val be k, to get accepted, you need to do the following things:

// Change the array nums such that the first k elements of nums contain the elements which are not equal to val. The remaining elements of nums are not important as well as the size of nums.
// Return k.
// Custom Judge:

// The judge will test your solution with the following code:

// int[] nums = [...]; // Input array
// int val = ...; // Value to remove
// int[] expectedNums = [...]; // The expected answer with correct length.
//                             // It is sorted with no values equaling val.

// int k = removeElement(nums, val); // Calls your implementation

// assert k == expectedNums.length;
// sort(nums, 0, k); // Sort the first k elements of nums
// for (int i = 0; i < actualLength; i++) {
//     assert nums[i] == expectedNums[i];
// }
// If all assertions pass, then your solution will be accepted.

// Example 1:

// Input: nums = [3,2,2,3], val = 3
// Output: 2, nums = [2,2,_,_]
// Explanation: Your function should return k = 2, with the first two elements of nums being 2.
// It does not matter what you leave beyond the returned k (hence they are underscores).
// Example 2:

// Input: nums = [0,1,2,2,3,0,4,2], val = 2
// Output: 5, nums = [0,1,4,0,3,_,_,_]
// Explanation: Your function should return k = 5, with the first five elements of nums containing 0, 0, 1, 3, and 4.
// Note that the five elements can be returned in any order.
// It does not matter what you leave beyond the returned k (hence they are underscores).

// /**
//  * @param {number[]} nums
//  * @param {number} val
//  * @return {number}
//  */
// var removeElement = function (nums, val) {
//     let k = 0
//     for (let i = 0; i < nums.length; i++) {
//         if (nums[i] !== val) {
//             nums[k] = nums[i]
//             k++
//         }
//     }
//     return k
// };
// console.log(removeElement([0, 1, 2, 2, 3, 0, 4, 2], 2));
// console.log(removeElement([3, 2, 2, 3], 3));

// 13 - masala

// Table: Courses

// +-------------+---------+
// | Column Name | Type    |
// +-------------+---------+
// | student     | varchar |
// | class       | varchar |
// +-------------+---------+
// (student, class) is the primary key (combination of columns with unique values) for this table.
// Each row of this table indicates the name of a student and the class in which they are enrolled.

// Write a solution to find all the classes that have at least five students.

// Return the result table in any order.

// The result format is in the following example.

// Example 1:

// Input:
// Courses table:
// +---------+----------+
// | student | class    |
// +---------+----------+
// | A       | Math     |
// | B       | English  |
// | C       | Math     |
// | D       | Biology  |
// | E       | Math     |
// | F       | Computer |
// | G       | Math     |
// | H       | Math     |
// | I       | Math     |
// +---------+----------+
// Output:
// +---------+
// | class   |
// +---------+
// | Math    |
// +---------+
// Explanation:
// - Math has 6 students, so we include it.
// - English has 1 student, so we do not include it.
// - Biology has 1 student, so we do not include it.
// - Computer has 1 student, so we do not include it.

// js emas boshqa tilda ishlash kerak ekan bu masalani lekin js da bo'lsa tog'ri edi

// function findClassesWithFiveStudents(arr) {
//     let x = {}
//     for (const element of arr) {
//         x[element.class] ? x[element.class]++ : x[element.class] = 1
//     }
//     let result = []
//     for (const key in x) {
//         if (x[key] >= 5) {
//             result.push(key)
//         }
//     }
//     return result
// }
// const Courses = [
//   { student: "A", class: "Math" },
//   { student: "B", class: "English" },
//   { student: "C", class: "Math" },
//   { student: "D", class: "Biology" },
//   { student: "E", class: "Math" },
//   { student: "F", class: "Computer" },
//   { student: "G", class: "Math" },
//   { student: "H", class: "Math" },
//   { student: "I", class: "Math" },
// ];
// console.log(findClassesWithFiveStudents(Courses));

// codewars

// 1 - masala

// Given two strings comprised of + and -, return a new string which shows how the two strings interact in the following way:

// When positives and positives interact, they remain positive.
// When negatives and negatives interact, they remain negative.
// But when negatives and positives interact, they become neutral, and are shown as the number 0.
// Worked Example
// ("+-+", "+--") ➞ "+-0"
// # Compare the first characters of each string, then the next in turn.
// # "+" against a "+" returns another "+".
// # "-" against a "-" returns another "-".
// # "+" against a "-" returns "0".
// # Return the string of characters.
// Examples
// ("--++--", "++--++") ➞ "000000"

// ("-+-+-+", "-+-+-+") ➞ "-+-+-+"

// ("-++-", "-+-+") ➞ "-+00"

// function neutralise(s1, s2) {
//   let result = "";
//   for (let i = 0; i < s1.length; i++) {
//     if (s1[i] !== s2[i]) {
//       result += 0;
//     } else {
//       result += s1[i];
//     }
//   }
//   return result;
// }
// console.log(neutralise("+-+", "+--"))
// console.log(neutralise("--++--", "++--++"))
// console.log(neutralise("-+-+-+", "-+-+-+"))
// console.log(neutralise("-++-", "-+-+"))

// 2 - masala

// Description:
// Write a function that takes an integer as input, and returns the number of bits that are equal to one in the binary representation of that number. You can guarantee that input is non-negative.

// Example: The binary representation of 1234 is 10011010010, so the function should return 5 in this case

// BitsAlgorithms

// function countBits(n) {
//   // Program Me
//     let result = 0
//     while (n > 0) {
//         result = (n % 2) + result
//         n = Math.floor(n / 2)
//     }
//     return result
// }
// console.log(countBits(1234));

// 3 - masala

// Create a function named divisors/Divisors that takes an integer n > 1 and returns an array with all of the integer's divisors(except for 1 and the number itself), from smallest to largest. If the number is prime return the string '(integer) is prime' (null in C#, empty table in COBOL) (use Either String a in Haskell and Result<Vec<u32>, String> in Rust).
// Examples:
// divisors(12) --> [2, 3, 4, 6]
// divisors(25) --> [5]
// divisors(13) --> "13 is prime"

// function divisors(integer) {
//   let result = [];
//   for (let i = 2; i < integer; i++) {
//     if (integer % i === 0) {
//       result.push(i);
//     }
//   }
//   if (result.length === 0) return `${integer} is prime`;
//   return result;
// }
// console.log(divisors(12));
// console.log(divisors(25));
// console.log(divisors(13));

// 4 - masala

// Your task is to sort a given string. Each word in the string will contain a single number. This number is the position the word should have in the result.
// Note: Numbers can be from 1 to 9. So 1 will be the first word (not 0).
// If the input string is empty, return an empty string. The words in the input String will only contain valid consecutive numbers.
// Examples
// "is2 Thi1s T4est 3a"  -->  "Thi1s is2 3a T4est"
// "4of Fo1r pe6ople g3ood th5e the2"  -->  "Fo1r the2 g3ood 4of th5e pe6ople"
// ""  -->  ""

// function order(words) {
//   words = words.split(" ");
//   let object = {};
//   for (const element of words) {
//     for (let i = 0; i < element.length; i++) {
//       if (element[i] > 0) {
//         object[element[i]] = element;
//       }
//     }
//   }
//   return Object.values(object).join(" ");
// }
// console.log(order("is2 Thi1s T4est 3a"));
// console.log(order("4of Fo1r pe6ople g3ood th5e the2"));


// 5 - masala 

// You are going to be given a non-empty string. Your job is to return the middle character(s) of the string.
// If the string's length is odd, return the middle character.
// If the string's length is even, return the middle 2 characters.
// Examples:
// "test" --> "es"
// "testing" --> "t"
// "middle" --> "dd"

// function getMiddle(s) {
//   //Code goes here!
//  if(s.length % 2 === 1){
//    return s[Math.ceil(s.length/2) - 1]
//   }else{
//     return s[Math.floor(s.length/2) - 1] + s[Math.ceil(s.length/2)]
//   }
//   }
//   console.log(getMiddle("test"));
//   console.log(getMiddle("testing"));
//   console.log(getMiddle("middle"));
  