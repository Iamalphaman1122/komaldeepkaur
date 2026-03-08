const ctx=document.getElementById("riskChart");

new Chart(ctx,{

type:"bar",

data:{

labels:["Low","Medium","High"],

datasets:[{

label:"Risk Distribution",

data:[12,7,4]

}]

}

});