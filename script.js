// CLOCK

function updateClock() {

const now = new Date();

document.getElementById(
"digitalClock"
).innerHTML =
now.toLocaleTimeString();

document.getElementById(
"date"
).innerHTML =
now.toDateString();

}

setInterval(
updateClock,
1000
);

updateClock();



// NOTES

const notes =
document.getElementById(
"notes"
);

function addNote(){

let input =
document.getElementById(
"noteInput"
);

if(
input.value===""
)return;

let li =
document.createElement(
"li"
);

li.innerHTML=`

${input.value}

<button onclick="removeNote(this)">
❌
</button>

`;

notes.appendChild(li);

input.value="";

}

function removeNote(btn){

btn.parentElement.remove();

}



// CALCULATOR

const display =
document.getElementById(
"display"
);

function press(v){

display.value+=v;

}

function calculate(){

try{

display.value=
eval(
display.value
);

}

catch{

display.value=
"Error";

}

}

function clearDisplay(){

display.value="";

}



// SIDEBAR BUTTONS

document
.querySelectorAll(
".sidebar a"
)
.forEach(
btn=>{

btn.addEventListener(
"click",
function(e){

e.preventDefault();

let name =
this.innerText;

if(
name==="Dashboard"
){

window.scrollTo({
top:0,
behavior:"smooth"
});

}

if(
name==="Tasks"
){

alert(
"Tasks opened"
);

}

if(
name==="Calendar"
){

alert(
"Calendar opened"
);

}

if(
name==="Stats"
){

alert(
"Statistics loading"
);

}

if(
name==="Settings"
){

toggleTheme();

}

}
);

}
);




// DARK MODE

let dark=true;

function toggleTheme(){

if(dark){

document.body.style.background=
"#f4f4f4";

document.body.style.color=
"black";

dark=false;

}

else{

document.body.style.background=
"#050c1f";

document.body.style.color=
"white";

dark=true;

}

}



// SEARCH

function searchWidget(){

let value =
prompt(
"Search:"
);

if(value){

alert(
"Searching "+value
);

}

}



// MUSIC

let playing=false;

function toggleMusic(){

playing=!playing;

alert(

playing
?

"Music Playing"

:

"Music Paused"

);

}



// FOCUS MODE

function startFocus(){

document.body.style.filter=
"contrast(120%)";

alert(
"Focus Mode Enabled"
);

}