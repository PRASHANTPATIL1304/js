//document.write to show result on ui



//number divide by 3 and 7

const cl=console.log ;

for (var i=1; i<=100; i++){
    if(i%3==0 && i%7==0){
        cl(i)
    }
}

var resultShow=document.getElementById(resultShow);

for(var a=1;a<=5;a++){
    for(var b=1;b<=a;b++){
        document.write(b)
    }
    document.write("<hr>")
}