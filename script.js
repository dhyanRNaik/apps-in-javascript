var choices=prompt("Welcome to the Area Calculator  \n please Enter your choice.\n1.Area of Rectangle\n2.Area of Circle\n3.Area of Triangle\n4.Area of Parallelogram");
if(choices=='1'){
    var l=prompt("Enter The length")
    var b=prompt("Enter The breadth");
    var result= Number(l) * Number(b);
    alert("The area   is: " + result);

}
if(choices=='2'){
    
  var h=prompt("Enter The height");
    var r=prompt("Enter The base");
    var result=Number(h) * Number(r)/2;
    alert("The area is: " + result);
}
if(choices=='3'){
    var r=prompt("Enter The radius");
    var result=3.14 * Number(r) * Number(r);
    alert("The area is: " + result);
}
if(choices=='4'){
    var b=prompt("Enter The base");
    var h=prompt("Enter The height");
    var result=Number(b) * Number(h);
    alert("The area is: " + result);
}

