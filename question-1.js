// Question 01
// document.write(" <h1> Question 01");

// var a=10;
// document.write("Increment" + "<br>");

// document.write( "the value of a is=" + a  +"<br>");

// document.write(  " the value of ++a is " + ++a + "<br>");
// document.write(" Now the value of a is="+ a  +"<br>");
// document.write(" the value of a++is="+ a++  + "<br>");
// document.write(" Now the value of a is="+ a  +"<br>");

// document.write("Decrement" + "<br>");
// document.write( "Now the value of --a is=" + --a +"<br>")
// document.write("chek the value of a is ="+ a  +"<br>");
// document.write( "Now the value of a-- is=" + a-- +"<br>")
// document.write("chek the value of a is ="+ a  +"<br>");

// document.write("-----------------------------" +"<br>");
// document.write("-----------------------------" +"<br>");





//  Question 2

// document.write("equation = --a - --b + ++b + b--" +"<br>")
// document.write("-----------------------------" +"<br>");
// document.write("-----------------------------" +"<br>");

// var a = 2, b = 1;

// document.write("the value of  a is: "+a+"<br>");
// document.write("the value of  b is: "+b+"<br>");

// document.write("-----------------------------" +"<br>");

// document.write ("the value of --a is: " + --a  +"<br>");
// document.write ("the value of  --b is: " +  --b  +"<br>");
// document.write ("the value of  ++b is: " +  ++b  +"<br>") ;
// document.write ("the value of  b-- is: " +  b--  +"<br>"); 
// document.write ("the value of  b-- is: " +  b--  +"<br>") ;
// document.write("-----------------------------" +"<br>");

// var a = 1;
// var b = 0;
// var c = 1;
// var d = 1;
// var e = 0;

// var allVar = a-b+c+d+e;
// document.write( "Now the finally ansawer is: " +allVar)





// Question 03
// var name = prompt("your name");

// document.write("Hello"+ "  " + name + "   "+ "kisa hu" +"<br>") ;
// document.write("Welcome to my website 😊");




// Question 5

// var num =prompt("enter a number")

// document.write("<h2> Multiplication Table of " + num + "</h2>");

// for (var i = 1; i <= 10; i++) {
//     document.write(num + " x " + i + " = " + (num * i) + "<br>");
// }

// Question 6



// var sub1 = prompt("Enter first subject name");
// var sub2 = prompt("Enter second subject name");
// var sub3 = prompt("Enter third subject name");

// var total = 100;

// var marks1 = +prompt("Enter marks for " + sub1);
// var marks2 = +prompt("Enter marks for " + sub2);
// var marks3 = +prompt("Enter marks for " + sub3);

// var totalMarks = total * 3;
// var studMarks = marks1 + marks2 + marks3;
// var percentage = studMarks / totalMarks * 100;

// document.write("<table border='1'>");
// document.write("<tr><th>Subject</th><th>Total Marks</th><th>StudMarks</th><th>Percentage</th></tr>");

// document.write("<tr><td>" + sub1 + "</td><td>" + total + "</td><td>" + marks1 + "</td><td>" + marks1 + "%</td></tr>");
// document.write("<tr><td>" + sub2 + "</td><td>" + total + "</td><td>" + marks2 + "</td><td>" + marks2 + "%</td></tr>");
// document.write("<tr><td>" + sub3 + "</td><td>" + total + "</td><td>" + marks3 + "</td><td>" + marks3 + "%</td></tr>");

// document.write("<tr><th>Total</th><th>" + totalMarks + "</th><th>" + studMarks + "</th><th>" + percentage + "%</th></tr>");
// document.write("</table>");



// Question 7


var output = prompt("Enter a character"),
    code = output;

if (code >= 48 && code <= 57)
    document.write("Number");
else if (code >= 65 && code <= 90)
    document.write("Uppercase Letter");
else if (code >= 97 && code <= 122)
    document.write("Lowercase Letter");
else
    document.write("Invalid Input");




















