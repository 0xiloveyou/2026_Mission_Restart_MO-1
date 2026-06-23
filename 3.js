 /*

 cosnt akm = 'amefo df sdfof
 sdfsdfasfdasf'

 consle.log(akm)

 not valid in es6 

 ------------------------

valid but not woking properly 
we wanted 'sdfsdfasfdasf' in next line 


  cosnt akm = 'amefo df sdfof' +
 'sdfsdfasfdasf'

 consle.log(akm)

 ------------------------------------


 manually adding next line 



   cosnt akm = 'amefo df sdfof\n' +
 'sdfsdfasfdasf\n'

 consle.log(akm)


 -------------------------------

 in es6 we got backteck form keybared
 ` `

 template string 


 const akm = `sdfasl;dfs
 fd
 asdfdas
 fas
 `

 --------------------------

another usecase of tempalte sting 


function sum(a,b){
 
 const  c = a+b

  console.log("fist "+ a + " secod " + c);
}

sum(2,3);

----------------------------------------


`akdsf sdfksadjfk ${a} sdfsdjf ${b} sfdsf ${c}`
  ^
static             ^
                 dynamic
                                   
function sum(a,b){
 
 const  c = a+b
 const output = `akdsf sdfksadjfk ${a} sdfsdjf ${b} sfdsf ${c}`
  console.log(output);
}

sum(2,3);


 */




