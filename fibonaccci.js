#!/usr/bin/env node

const numbers = [0, 1];
console.log(numbers);
 const value = parseInt(prompt("Fibonacci length: "));

 //iteration

// function fibonacci(value) {
   
//     for (let i = 2; i < value; i++) {
//         numbers[i] = numbers[i - 2] + numbers[i - 1]
//     }
//     console.log(numbers);

// }

fibonacci(value);

//ricorsion

function fibonacci(value, n=2, sum=0){
    
    if(n===value) return;
    sum=numbers[n-2]+numbers[n-1];
    numbers.push(sum);
    console.log("This was printed recursively");
    return fibonacci(value, n+1, sum);
    
}
console.log(numbers);