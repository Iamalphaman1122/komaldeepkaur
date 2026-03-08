const form=document.getElementById("patientForm");
const table=document.getElementById("patientTable");

form.addEventListener("submit",function(e){

e.preventDefault();

let age=parseInt(document.getElementById("age").value);
let weight=parseFloat(document.getElementById("weight").value);
let height=parseFloat(document.getElementById("height").value)/100;
let bp=parseInt(document.getElementById("bp").value);
let glucose=parseInt(document.getElementById("glucose").value);

let bmi=weight/(height*height);

let ageGroup;

if(age<18) ageGroup="Child";
else if(age<40) ageGroup="Adult";
else if(age<60) ageGroup="Middle";
else ageGroup="Senior";

let score=0;

if(bmi>30) score+=2;
if(bp>140) score+=2;
if(glucose>120) score+=2;
if(age>50) score+=1;

let risk;

if(score<=2) risk="Low";
else if(score<=4) risk="Medium";
else risk="High";

let row=`

<tr>

<td>${age}</td>
<td>${bmi.toFixed(2)}</td>
<td>${ageGroup}</td>
<td>${risk}</td>

</tr>

`;

table.innerHTML+=row;

});