var choice=prompt("Welcome to the perimeter Calculator  \n please Enter your choice.\n1.Perimeter of Rectangle\n2.Perimeter of Circle\n3.Perimeter of Triangle\n4.Perimeter of Parallelogram");
if(choice==1){
    var l =prompt("Enter the length");
    var b =prompt("Enter the breadth");
    var result=2 * (Number(l) + Number(b));
    alert("The perimeter is: " + result);
}
if(choice==2){
    var r=prompt("Enter The radius");
    var result=2 * 3.14 * Number(r);
    alert("The perimeter is: " + result);
}
if(choice==3){
    var a =prompt("Enter the first side");
    var b =prompt("Enter the second side");
    var c =prompt("Enter the third side");
    var result=Number(a) + Number(b) + Number(c);
    alert("The perimeter is: " + result);
}
if(choice==4){
    var b =prompt("Enter the base");
    var h= prompt("Enter the height");
    var result=2 * (Number(b) + Number(h));
    alert("The perimeter is: " + result);
}