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
<<<<<<< HEAD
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

//Array 

const stringArr= ['q', 'w', 'e', ];
const number = [1,2,3,4,5,];
const boolArr = [true  ,false];
const mixed = ["a", 2 , true, undefine , null,{a:'A'}, ["b"]];
console.log(mixed);


class  AMyArry{
    constructor (){
        this.length = 0;
this.data = {} ;
   }
} 
push(item){
this.data[this.length ]= item;
this.length++;
return this.length;

//console.log("-------", this .data[this.length]);
}
const mynewArray = new Array ();
mynewArray.push("Apple");
mynewArray.push("banana");
mynewArray.push("lichi");
mynewArray.push("pineapple");
mynewArray.push("watermelon");

console.log(mynewArray);


=======
};
findStudent(studentDatabase, "jordan");
>>>>>>> 7225514b9aadccd0cf5fffd97d06e0864734ba10
