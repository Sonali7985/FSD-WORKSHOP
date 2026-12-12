
// Check if a year is a leap year
let s = 3 * 2.00;
document.write(s);
document.write("<br>");
let year=1100;
if(year%400==0 || (year%4==0 && year%100!=0)){
       document.write("leap year");
}else{
      document.write("Not leap");
}