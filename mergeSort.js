#!/usr/bin/env node


function mergeSort(arr) {
    if (arr.length < 2) return arr;
  
    const mid = Math.floor(arr.length / 2);
    const firstHalf = arr.slice(0, mid);
    const secondHalf = arr.slice(mid);
  
    return merge(mergeSort(firstHalf), mergeSort(secondHalf));
  }
  
  function merge(firstHalf, secondHalf) {
    const sortedArray = [];
  
    while (firstHalf.length && secondHalf.length) {
      if (firstHalf[0] <= secondHalf[0]) {
        sortedArray.push(firstHalf.shift());
      } else {
        sortedArray.push(secondHalf.shift());
      }
    }
  
    return [...sortedArray, ...firstHalf, ...secondHalf];
  }
  
//   const numbers = [3, 2, 1, 13, 8, 5, 0, 1];
  const numbers = [105, 79, 100, 110];
  console.log(mergeSort(numbers));