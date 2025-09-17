let s1= document.getElementById("box1")
let s2= document.getElementById("box2")
let s3= document.getElementById("box3")
let s4= document.getElementById("box4")
// square.style.color = "red"
let clr = "yellow";
s1.addEventListener("mouseenter", function(){
if (clr == "yellow")
{s1.style.backgroundColor = "yellow";
    clr = "red";
}
else if(clr === "red") {
s1.style.backgroundColor = "red";
    clr = "green";}
else if (clr === "green") {
        s1.style.backgroundColor = "green";
        clr = "yellow";
}})
s1.addEventListener("mouseenter", function() {
    s1.innerHTML = `<h1>HEY!!</h1>`})
s1.addEventListener("mouseleave", function(){s1.innerHTML = `<h1>How</h1>`})
s1.addEventListener("mouseenter", function() {
    s1.innerHTML = `<h1>Are You</h1>`})

s1.addEventListener("mouseleave", function(){
    s1.style.backgroundColor = "white"})
//  s1.addEventListener("mouseleave", function(){ 
// s1.style.backgroundColor = ""})


s2.addEventListener("mouseenter", function(){
    s2.style.backgroundColor = ""
    r = Math.floor(Math.random()*100);
    s2.innerHTML = `<h1>${r}</h1>`
})

s3.addEventListener("mouseenter", function(){
    s3.style.backgroundColor = ""
    r1 = Math.floor(Math.random()*256);
    r2 = Math.floor(Math.random()*256);
    r3 = Math.floor(Math.random()*256);
    s3.style.backgroundColor= `rgb(${r1} ,${r2}, ${r3} `;})
 
    
 s4.addEventListener("click", function(){
s1.style.backgroundColor = ""
r1 = Math.floor(Math.random()*255);
r2 = Math.floor(Math.random()*255);
r3 = Math.floor(Math.random()*255);
s1.style.backgroundColor= `rgb(${r3} ,${r1}, ${r1}`;
s2.style.backgroundColor= `rgb(${r2} ,${r1}, ${r3}`;
s3.style.backgroundColor= `rgb(${r3} ,${r2}, ${r1}`;})
s4.addEventListener("mouseleave", function(){
    s1.style.backgroundColor = "pink"
    s2.style.backgroundColor = "pink"
    s3.style.backgroundColor = "pink"})