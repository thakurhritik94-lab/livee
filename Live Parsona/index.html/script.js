async function sendMessage(){

let input=document.getElementById("userInput");
let message=input.value;

if(message==="") return;

let chat=document.getElementById("chatBox");

/* user message */

let user=document.createElement("div");
user.className="user";
user.innerText=message;
chat.appendChild(user);

input.value="";

/* send to server */

let response = await fetch("/chat",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({message:message})

});

let data = await response.json();

/* ai message */

let ai=document.createElement("div");
ai.className="ai";
ai.innerText=data.reply;

chat.appendChild(ai);

chat.scrollTop=chat.scrollHeight;

}