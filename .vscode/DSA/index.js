// const studentDatabase = ["john", "Arick", "eleven", "jordan"];


// const findStudent =(allStudents, studentName)=>{
//     for (let i=0;i<allStudents.length;i++){
//         if (allStudents[i] === studentName ){
//             console.log(`Found ${studentName}`);
//         }
//     }
// };
// findStudent(studentDatabase, "jordan");


//BigO

const groceries = ['milk', 'banana', 'eggs', 'flour'];

const searchForItem =(item)=>{
    for (let i =0; i<groceries.length; i++){
        if (groceries[i] === item){
            console.log(`found:${item}`);
        }
    }
  for (let j= 0; j<groceries.length; j++){
    if (groceries[j] === item){
        console.log(`Found:${item}2`);
    }
  }
}
searchForItem("eggs");

//0(1)
const numbers = [1,2 , 3, 4, 5];

const getElement = (arr,index) =>arr[index];
console.log(getElement(numbers,0));

//0(n^2) 2for loop or quadretic time 

function findPairs(arr){
    for(let i=0; i<arr.length; i++){
        for(let j=i+1; j<arr.lengthj++){
console.log(`pair:${arr[i]}, ${arr[j]}`);
        }
    }
}
const numbers =[1, 2, 3, 4, 5];
findPairs(numbers);

//O(logn)
