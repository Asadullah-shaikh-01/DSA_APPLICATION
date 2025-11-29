//  Search for a given element in an array
//  let arr =[12, 34, 10, 6, 40];
// let target = 10;
//  function leanerQuestion (arr,target){
 
//     for(let i=0;i<=arr.length;i++){
//         if(arr[i]===target){
//             return true
//         }
//     }
//     return false
     
//  }

// console.log(leanerQuestion(arr,target));


// Find the index of the first occurrence of an element

// let arr =[5, 7, 7, 8, 8, 10];
// let target =8
// function firstOccuranceElement (arr,target){
     
//     
//     for(let i=0;i<=arr.length;i++){
//         if(arr[i] ===target){
//             return i
//         }
//     }
//     return -1

// }

// console.log(firstOccuranceElement(arr,target));

// let arr =[2, 4, 7, 4, 9, 4, 11];
// let target =4;
// function lastOccuranceElement (arr,target){
    
//     for(let i=arr.length;i>=0;i--){
//         if(arr[i] ===target){
//             return i
//         }
//     }
//     return -1

// }

// console.log(lastOccuranceElement(arr,target));


// let arr =[1, 2, 3, 2, 2, 4, 5];
// let target =2;
// function CountElement (arr,target){
//    let count =0
//     for(let i=0;i<=arr.length;i++){
//         if(arr[i] ===target){
//             count++
//         }
//     }
//     return count

// }

// console.log(CountElement(arr,target));


// let arr = [45, 12, 78, 34, 23, 89, 2];
// function findMaxAndMin(arr) {
//     let min=arr[0]
// let max=arr[0]
//     for(let i=1;i<arr.length;i++){
//     if(arr[i]< min){
//       min =arr[i];
//     }
//     else if(arr[i]>max){
//         max=arr[i];
//     }
// }
// return [min,max]

// } 

// console.log(findMaxAndMin(arr));



// let arr = [
//   [10, 20, 30],
//   [40, 50, 60],
//   [70, 80, 90]
// ]

// let target =80;

// function array2DFindIndexElement(arr,target){
//    for(let i=0;i<arr.length;i++){
//         for(let j=0;j<=arr[i].length;j++){
//             if(arr[i][j]===target){
//                 return [i,j]
//             }
//         }
//     }
//     return [-1,-1]
// }
// console.log(array2DFindIndexElement(arr,target));



// let arr = [
//   [
//     [1, 2, 3],
//     [4, 5, 6]
//   ],
//   [
//     [7, 8, 9],
//     [10, 11, 12]
//   ]
// ]

// let target = 11

// function Array3DFindIndexElement(arr,target){

//     for(let i=0;i<arr.length;i++){
//         for(let j=0;j<arr[i].length;j++){
//             for(let k=0;k<arr[i][j].length;k++){
//                 if(arr[i][j][k]===target){
//                      return [i, j, k]
//                 }
//             }
//         }
//     }
//      return [-1, -1, -1]


// }

// console.log(Array3DFindIndexElement(arr,target));




// let arr=[12, 35, 1, 10, 34, 1];

// function largestSecondElement(arr){
 
//     if(arr.length < 2) return null

//     //first finding largest element
//     let largest =arr[0]
//     for(let i=0;i<=arr.length;i++){
//         if(arr[i] > largest){
//           largest =arr[i]
//         }
//     }

//     //find second largest 
//    let secondLargest =-Infinity;
//    for(let i=0;i<arr.length;i++){
//     if(arr[i]  !== largest && arr[i] > secondLargest ){
//         secondLargest =arr[i]
//     }
//    }
//    return secondLargest;

// }
// console.log(largestSecondElement(arr));

// let main = [1, 2, 3, 4, 5, 6];
// let sub = [3, 4, 5];

// function SubArray(main, sub) {
//   for (let i = 0; i < main.length - sub.length; i++) {
//     let found = true;
//     for (let j = 0; j < sub.length; j++) {
//       if (main[i + j] !== sub[j]) {
//         found = false;
//         break;
//       }
//     }
//     if (found) return true;
//   }
//   return false;
// }


// console.log(SubArray(main, sub));


let array=[4, 1, 8, 12, 15];
let target=10

function findClosetNumberOfTarget (array,target) {

    let closest =array[0]
for(let i=0;i<array.length;i++){
      if (Math.abs(array[i] - target) < Math.abs(closest - target)) {
      closest = array[i];
    }
  }

  return closest;
}
console.log(findClosetNumberOfTarget(array,target));








