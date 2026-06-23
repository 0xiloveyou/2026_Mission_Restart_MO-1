/*


 function akm(num1, num2){ // passing perameters
    total = num1 + num2;

    console.log(num1, num2, total);
 }

 akm(2,3); // passing argunments

 ----------------------------------------


  function akm(num1, num2){ // extra value are ignored >> no problem
    total = num1 + num2;

    console.log(num1, num2, total);
 }

 akm(2,3,2,3,4);

 -------------------------------------


   function akm(num1, num2){ 
    total = num1 + num2;

    console.log(num1, num2, total);
 }

 akm(2);

output -->> 2 undefied NaN
        >> number + undefined = not a number 


----------------------------------------------

   function akm(num1, num2){ 
    total = num1 + num2;

    console.log(num1, num2, total);
 }

 akm();

output -->> undefined undefied NaN


----------------------------------------------

to get rid of that problem if we don get any perameter 
we use default perameter in es6


defaul value will only used if value not available from argument 



function akm(num1, num2 = 0){ // set 0 as default perameter of num2
                             // 0 + anything = 0 that's why 0 
    total = num1 + num2;

    console.log(num1, num2, total);
 }

 akm(2);

 output = 2
        
----------------------------



function multiply (num1 , num2 = 1){

}

------------------------------------------

defalt value:

string = ''


arrray = []

object = {}
-------------------------------






 */




