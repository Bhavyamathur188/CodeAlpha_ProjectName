async function sendMessage(){

const input=document.getElementById("message");

const text=input.value;

if(text=="") return;

const chat=document.getElementById("chatbox");

chat.innerHTML+=`<div class="user"><span>${text}</span></div>`;

const response=await fetch("/chat",{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

message:text

})

});

const data=await response.json();

chat.innerHTML+=`<div class="bot"><span>${data.reply}</span></div>`;

chat.scrollTop=chat.scrollHeight;

input.value="";

}