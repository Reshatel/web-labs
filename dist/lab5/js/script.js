function findMaxNumber(arr) {
  if (arr.length === 0) return null;
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}

const numbers1 = [10, 4, 45, 7, 21];
console.log('Завдання 1: максимум у [10, 4, 45, 7, 21] =', findMaxNumber(numbers1));
console.log('Завдання 1: максимум у [-5, -2, -9] =', findMaxNumber([-5, -2, -9]));
console.log('Завдання 1: максимум у [] =', findMaxNumber([]));

function countVowels(str) {
  const vowels = 'aeiou';
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i].toLowerCase())) count++;
  }
  return count;
}

console.log("Завдання 2: голосних у 'Hello World' =", countVowels('Hello World'));
console.log("Завдання 2: голосних у 'AEIOU xyz' =", countVowels('AEIOU xyz'));
console.log("Завдання 2: голосних у '' =", countVowels(''));

function filterEvenNumbers(arr) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) result.push(arr[i]);
  }
  return result;
}

const numbers2 = [1, 2, 3, 4, 5, 6, 7, 8];
console.log('Завдання 3: парні з [1..8] =', filterEvenNumbers(numbers2));
console.log('Завдання 3: парні з [3, 5, 9] =', filterEvenNumbers([3, 5, 9]));
console.log('Завдання 3: парні з [10, 15, 20, 25] =', filterEvenNumbers([10, 15, 20, 25]));
