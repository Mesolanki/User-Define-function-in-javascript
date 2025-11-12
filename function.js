// Largest Number in Array

function LargestNumber(size, value) {
    var max = value[0]
    for (var i = 0; i <= size; i++) {
        if (value[i] > max) {
            max = value[i];
        }
    }
    return max;
}
// Print Fibonacci equance
function calculateFibonacci(n) {

    if (typeof n !== 'number' || !Number.isInteger(n) || n < 0) {
        console.error("Input must be a non-negative integer.");
        return NaN;
    }

    if (n === 0) {
        return 0;
    }
    if (n === 1) {
        return 1;
    }
    return calculateFibonacci(n - 1) + calculateFibonacci(n - 2);
}

const index1 = 6;
const result1 = calculateFibonacci(index1);
console.log(`The Fibonacci number at index ${index1} is: ${result1}`);


const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
const size = array.length;
const maxNum = LargestNumber(size, array)
console.log(`Max num in Array is: ${maxNum}`)

// Count Occurrencess of character using function (no array)

function countCharOccurrences(sourceString, targetChar) {
    let count = 0;

    if (typeof targetChar !== 'string' || targetChar.length !== 1) {
        console.error("Target must be exactly one character.");
        return 0;
    }

    for (let i = 0; i < sourceString.length; i++) {

        if (sourceString[i] === targetChar) {
            count++;
        }
    }

    return count;
}

const sentence = "Finish your homework.";
const char1 = 'i';
const char2 = 'e';
const char3 = 'o';

const countO = countCharOccurrences(sentence, char1);
console.log(`The character '${char1}' appears ${countO} times.`);

const countE = countCharOccurrences(sentence, char2);
console.log(`The character '${char2}' appears ${countE} times.`);

const countZ = countCharOccurrences(sentence, char3);
console.log(`The character '${char3}' appears ${countZ} times.`);

//Reverse a Number using function
function reverseNumber(n) {
  
    const isNegative = n < 0;
    let number = Math.abs(n);
    let reversed = 0;

    
    while (number > 0) {
        const lastDigit = number % 10;
        reversed = (reversed * 10) + lastDigit;
        number = Math.floor(number / 10);
    }


    return isNegative ? -reversed : reversed;
}


const num1 = 5487;
const reversed1 = reverseNumber(num1);
console.log(`Original: ${num1}, Reversed: ${reversed1}`);
