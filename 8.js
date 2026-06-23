/* 

const akm = {
    name : 'akmd',
    id : 34
}

const keys =  Object.keys(akm)
const values = Object.values(akm)
const entries = Object.entries(akm)
console.log(keys)
console.log(values)
console.log(entries)
------------------------------------------------

const akm = {
    name : 'akmd',
    id : 34
}

delete akm.id
console.log(akm)

delete any property 
--------------------------------------------


const akm = {
    name : 'akmd',
    id : 34
}

akm.id += 100
console.log(akm)


assighmnet also possible 
--------------------------------------------


const akm = {
    name : 'akmd',
    id : 34
}
Object.freeze(akm) // now we can't delete or modefy any property

akm.id += 100
delete akm.id
console.log(akm)
-------------------------------------------------


const akm = {
    name : 'akmd',
    id : 34
}
Object.seal(akm) // now we can't delete 
//  but we can  modefy any property

akm.id += 100
delete akm.id
console.log(akm)
-------------------------------------------------
------------------------------------------------
-------------------------------------------------
---------------------------------------------------
------------------------------------------------------
----------------------------------------------------------

*/

