
// Toggle theme
const t = document.getElementById("themeToggle");
if(localStorage.theme==="light") document.body.classList.add("light");

t.onclick=()=>{
  document.body.classList.toggle("light");
  localStorage.theme = document.body.classList.contains("light")?"light":"dark";
};

// Load feedback
async function load(){
  const r = await fetch("/api/feedback/get");
  const data = await r.json();
  const list = document.getElementById("list");
  list.innerHTML="";
  data.forEach(x=>{
    const d=document.createElement("div");
    d.className="feedback-item";
    d.innerHTML=`<strong>${x.name}</strong><br>${x.msg}`;
    list.appendChild(d);
  });
}
load();

document.getElementById("form").onsubmit=async(e)=>{
  e.preventDefault();
  const name=document.getElementById("name").value;
  const msg=document.getElementById("msg").value;
  await fetch("/api/feedback/post",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({name,msg})
  });
  document.getElementById("name").value="";
  document.getElementById("msg").value="";
  load();
};
