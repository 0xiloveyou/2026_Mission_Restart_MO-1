/*
----->> es6



const name = "akm";
name = "groga";  // we can't cahnge const 
console.log(name); 

-------------------------------

let akm = "groga";  // when declearing using let 
                    // cahngalbe 
akm = "meow";

console.log(akm);

---------------------------


console.log(akm); // becoso of scope resulation 
                 // we get error 
                // before initialization we can't acess
            // also applicabke for const 
let akm = "groga";
akm = "meow";


----------------------------

scope resulation of var


console.log("value of akm = ", akm);
var akm = "groga";

output --->> value of akm =  undefined
                                ^
                              take the name of taht variable / not value


-----------------------------------

temporal dead variable 

--------------------


when using arrray we can modefy array
cause array use referance value



const dress = ['akm', 'groag'];
dress.push('meow');
console.log(dress);

------------------------------



we can also modefy object value 

const student = {name : "akm", mark: 50};
student.mark = 60;
console.log(student);


*/




