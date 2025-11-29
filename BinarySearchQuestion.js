// let arr = [1, 3, 5, 7, 9];
// let target = 7;
// function findingElementIndex(arr, target) {
//   let low = 0;
//   let high = arr.length - 1;
//   while (low <= high) {
//     let mid = Math.floor((low + high) / 2);

//     if (arr[mid] === target) {
//       return mid; // its print index value 3
//       // return arr[mid] // its print value 7
//     } else if (arr[mid] < target) {
//       low = mid + 1;
//     } else {
//       high = mid - 1;
//     }
// }
// return -1;
// }

// console.log(findingElementIndex(arr, target));

// let arr = [2, 4,4,4,4, 4, 4, 6, 8]
// let target = 4


// function firstIndex(arr,target){
//   let low =0,high=arr.length-1;
//      let first =-1
//       while (low <= high) {
//     let mid = Math.floor((low + high) / 2);

//     if (arr[mid] === target) {
//       first = mid;
//       high = mid - 1; // keep searching left
//     } else if (arr[mid] < target) {
//       low = mid + 1;
//     } else {
//       high = mid - 1;
//     }
//   }

//   return first;
// }

// function lastIndex (arr,target){
//     let low=0,high=arr.length-1;
//     let last=-1

//     while(low <= high){
//         let mid =Math.floor((low+high)/2)

//     if(arr[mid] ===target){
//         last = mid
//         low = mid +1 //keep searching on right side
//     }else if(arr[mid] < target){

//         low =mid +1

//     }else{
//         high =mid -1
//     }
// }
//     return last 

// }

// function findingfirstAndLastElement (arr,target){

//     let first = firstIndex(arr,target);
//     if(first === -1 )return 0
//     let second = lastIndex(arr,target);

// //    return [first,last] // [1 , 3 ] giveing first and last index

//     return  second -first +1 //count total number to target element present same value 

// }


// console.log(findingfirstAndLastElement (arr,target));


// let arr = [2, 4, 6, 8, 10]
// let  target = 3


// function FindingGreaterNumber (arr,target){
//     let low=0,high=arr.length-1
//     let result = -1;

//     while(low<=high){

//         let mid =Math.floor ((low+high)/2)
//         if(arr[mid] === target){
//             return arr[mid]
//         }else if(arr[mid] <target){
//             low =mid + 1
//         }else {
//             result = arr[mid]
//             high=mid - 1
//          }
//     }
//    return result
// }

// console.log(FindingGreaterNumber(arr,target));



let x = 10

function squreRoot(x){
    
    let low =0,high =x
    let ans =0
while(low <=high){
    let mid =Math.floor((low+high)/2);
 
    if(mid *mid === x){
       return mid
    }else if (mid * mid < x){
        ans = mid
        low = mid +1
    }else {
        high =mid -1
    }
}
return ans

}
console.log(squreRoot(x));










































































