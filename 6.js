/* 

spread operator

const num = [2,3,3,4,54,5]
console.log(num)
console.log(...num) // ... operator 

------------------------------------------------



use case

const num = [2,3,3,4,54,5]
const mx = Math.max(...num)

console.log(mx)

--------------------------------------------

problem when copying 
use referance -->> premetive data type 

that's why if we cahgne in any apply to all automatically 


const num = [2,3,3,4,54,5]

const groga = num

groga.push(7)
console.log(num)
--------------------------------------------

to get rid of it 


const num = [2,3,3,4,54,5]

// const groga = [] // empty array assighned
 const groga = [...num] 
groga.push(7)
console.log(num)
-------------------------------------------------

const num = [2,3,3,4,54,5]


 const groga = [0, 4,43, ...num, 6,4,3,3] 
                         ^
                        additional
groga.push(7)
console.log(num)
-------------------------------------------------
 const groga = [0, 4,43, ...num, 6,4,...akm, 3,3] 
------------------------------------------------
smae woerk ofr object 


cosnt akm = {name: 'akm graog', mark : 90}
const groag = {name:'skf', ...akm}
-------------------------------------------------

const total = (a,b,c) => a+b+c;
const digit = [2,3,4]
console.log(total(...digit))
---------------------------------------------------
------------------------------------------------------
----------------------------------------------------------

*/


