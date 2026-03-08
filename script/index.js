const API="https://phi-lab-server.vercel.app/api/v1/lab/issues"

let allIssues=[]



function login(){

const username=document.getElementById("username").value
const password=document.getElementById("password").value

if(username==="admin" && password==="admin123"){

document.getElementById("loginPage").classList.add("hidden")
document.getElementById("mainPage").classList.remove("hidden")

loadIssues()

}else{
alert("Invalid credentials")
}

}



async function loadIssues(){

const res=await fetch(API)
const data=await res.json()

allIssues=data.data

displayIssues(allIssues)

}



function displayIssues(issues){

const container=document.getElementById("issueContainer")

container.innerHTML=""

document.getElementById("issueCount").innerText=
issues.length+" Issues"



issues.forEach(issue=>{

const date=new Date(issue.createdAt)

const formattedDate=
(date.getMonth()+1)+"/"+
date.getDate()+"/"+
date.getFullYear()



let statusIcon=issue.status==="open"
? "assets/Open-Status.png"
: "assets/Closed-Status.png"



let labelsHTML=""

issue.labels.forEach(label=>{

if(label==="bug"){
labelsHTML+=`
<span class="badge border text-[#EF4444] border-[#EF4444] gap-1">
<i class="fa-solid fa-bug"></i> BUG
</span>`
}

else if(label==="help wanted"){
labelsHTML+=`
<span class="badge border text-[#D97706] border-[#D97706] gap-1">
<i class="fa-regular fa-life-ring"></i> HELP WANTED
</span>`
}

else if(label==="enhancement"){
labelsHTML+=`
<span class="badge border text-[#00A96E] border-[#00A96E] gap-1">
<i class="fa-solid fa-wand-magic-sparkles"></i> ENHANCEMENT
</span>`
}

else if(label==="documentation"){
labelsHTML+=`
<span class="badge border text-gray-500">
DOCUMENTATION
</span>`
}

})



const card=document.createElement("div")

card.className=`card bg-base-100 shadow cursor-pointer
${issue.status==="open"?"issue-open":"issue-closed"}`



card.innerHTML=`

<div class="card-body">

<div class="flex justify-between">

<img src="${statusIcon}" class="w-7">

<span class="badge">
${issue.priority.toUpperCase()}
</span>

</div>

<h2 class="font-semibold text-sm mt-2">
${issue.title}
</h2>

<p class="text-xs text-gray-500">
${issue.description}
</p>


<div class="flex gap-2 mt-3 flex-wrap">
${labelsHTML}
</div>


<div class="text-xs text-gray-400 mt-3">

<p>#${issue.id} by ${issue.author}</p>
<p>${formattedDate}</p>

</div>

</div>
`

card.onclick=()=>openModal(issue)

container.appendChild(card)

})

}



function openModal(issue){

const date=new Date(issue.createdAt)

const formattedDate=
(date.getMonth()+1)+"/"+
date.getDate()+"/"+
date.getFullYear()



document.getElementById("modalTitle").innerText=issue.title



const status=document.getElementById("modalStatus")

status.innerText=issue.status==="open"?"Opened":"Closed"

status.className=
issue.status==="open"
? "badge bg-green-100 text-green-700"
: "badge bg-purple-100 text-purple-700"



document.getElementById("modalMeta").innerText=
"Opened by "+issue.author+" • "+formattedDate



let labelsHTML=""

issue.labels.forEach(label=>{

if(label==="bug"){
labelsHTML+=`
<span class="badge border text-red-500 border-red-500">
<i class="fa-solid fa-bug"></i> BUG
</span>`
}

if(label==="help wanted"){
labelsHTML+=`
<span class="badge border text-amber-600 border-amber-600">
<i class="fa-regular fa-life-ring"></i> HELP WANTED
</span>`
}

if(label==="enhancement"){
labelsHTML+=`
<span class="badge border text-green-600 border-green-600">
<i class="fa-solid fa-wand-magic-sparkles"></i> ENHANCEMENT
</span>`
}

if(label==="documentation"){
labelsHTML+=`
<span class="badge border">
DOCUMENTATION
</span>`
}

})

document.getElementById("modalLabels").innerHTML=labelsHTML



document.getElementById("modalDesc").innerText=issue.description

document.getElementById("modalAssignee").innerText=
issue.assignee || "Unassigned"



const priority=document.getElementById("modalPriority")

priority.innerText=issue.priority.toUpperCase()

priority.className=
issue.priority==="high"
? "badge bg-red-500 text-white"
: issue.priority==="medium"
? "badge bg-orange-400 text-white"
: "badge bg-gray-400 text-white"



document.getElementById("issueModal").showModal()

}



function closeModal(){
document.getElementById("issueModal").close()
}



function changeTab(type){

document.querySelectorAll(".btn").forEach(btn=>{
btn.classList.remove("active")
})

document.getElementById("tab-"+type).classList.add("active")

if(type==="all"){
displayIssues(allIssues)
}

if(type==="open"){
displayIssues(allIssues.filter(i=>i.status==="open"))
}

if(type==="closed"){
displayIssues(allIssues.filter(i=>i.status==="closed"))
}

}



async function searchIssue(){

const text=document.getElementById("searchInput").value

const res=await fetch(
`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${text}`
)

const data=await res.json()

displayIssues(data.data)

}