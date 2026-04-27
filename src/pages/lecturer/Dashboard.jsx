import { useState, useEffect } from "react";
import { getStudents, getAttendance, getBehavior } from "../../api/api";

export default function Dashboard() {

const classroom = JSON.parse(localStorage.getItem("classroom")) || {year:"",subject:"",group:""};

// STATES
const [students,setStudents] = useState([]);
const [search,setSearch] = useState("");
const [selected,setSelected] = useState(null);
const [attendance,setAttendance] = useState([]);
const [behavior,setBehavior] = useState([]);

// 🚀 LOAD DATA FROM FASTAPI
useEffect(()=>{

async function loadData(){
try{
const stuRes = await getStudents();
const attRes = await getAttendance();
const behRes = await getBehavior();

setAttendance(attRes.data);
setBehavior(behRes.data);

//  MERGE + CALCULATE SCORES
const merged = stuRes.data.map(student=>{

const attRecords = attRes.data.filter(a=>a.student_id===student.student_id);
const behRecords = behRes.data.filter(b=>b.student_id===student.student_id);

//  calculations
const attendanceRate = attRecords.length * 10;
const attentionScore = behRecords.length * 8;
const behaviorScore = behRecords.length * 7;
const overall = Math.round((attendanceRate + attentionScore + behaviorScore)/3);

return {
id: student.student_id,
email: student.student_id.toLowerCase()+"@gmail.com", // auto  email
attendance: attendanceRate,
attention: attentionScore,
behavior: behaviorScore,
overall
};

});

merged.sort((a,b)=>b.overall-a.overall);
setStudents(merged);

}catch(err){
console.error("Dashboard load error:",err);
}
}

loadData();
},[]);

//  RISK STUDENTS
const risky = students.filter(s=>s.behavior < 60);

//  EXPORT CSV
const exportCSV=()=>{
let csv="ID,Attendance,Attention,Behavior,Overall\n";
students.forEach(s=>{
csv+=`${s.id},${s.attendance},${s.attention},${s.behavior},${s.overall}\n`;
});
const blob=new Blob([csv],{type:"text/csv"});
const link=document.createElement("a");
link.href=URL.createObjectURL(blob);
link.download="student_report.csv";
link.click();
};

//  AUTO EMAIL RISK STUDENTS
const notifyRiskStudents = () => {

if(risky.length === 0){
alert("No risk students 🎉");
return;
}

const emails = risky.map(s => s.email).join(",");

const subject = "Student360 Risk Warning";

const body = `Dear Student,

Our AI system has detected that you are currently in the RISK category.

Please improve:
• Attendance
• Attention
• Classroom Behaviour

Contact your lecturer if you need support.

Regards,
Student360 System`;

window.location.href =
`mailto:${emails}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

return(
<div className="p-8 text-white">

<h2 className="text-xl mb-6">
Year {classroom.year} | {classroom.subject} | Group {classroom.group}
</h2>

{/* DASHBOARD CARDS */}
<div className="grid grid-cols-3 gap-4 mb-6">

<div className="bg-[#0b2236] p-4 rounded text-center">
<h3 className="text-2xl font-bold">{students.length}</h3>
<p>Total Students</p>
</div>

<div className="bg-[#0b2236] p-4 rounded text-center">
<h3 className="text-2xl font-bold">{attendance.length}</h3>
<p>Attendance Records</p>
</div>

<div className="bg-[#0b2236] p-4 rounded text-center">
<h3 className="text-2xl font-bold">{behavior.length}</h3>
<p>Behavior Logs</p>
</div>

</div>

{/* ALERT */}
{risky.length>0 && (
<div className="bg-red-700 p-3 mb-3 rounded">
⚠ {risky.length} students need attention
</div>
)}

<button onClick={exportCSV} className="bg-green-600 px-4 py-2 mb-3 rounded">
Download CSV Report
</button>

<button
onClick={notifyRiskStudents}
className="bg-red-600 px-4 py-2 mb-3 ml-3 rounded">
Notify Risk Students 📧
</button>

<input
placeholder="Search Student"
className="p-2 bg-black mb-4 ml-4"
onChange={e=>setSearch(e.target.value)}
/>

<table className="w-full bg-[#0b2236] rounded">
<thead>
<tr>
<th>Rank</th>
<th>ID</th>
<th>Attendance</th>
<th>Attention</th>
<th>Behavior</th>
<th>Overall</th>
<th>Status</th>
</tr>
</thead>

<tbody>
{students.filter(s=>s.id.toLowerCase().includes(search.toLowerCase()))
.map((s,i)=>(
<tr key={i}
className="text-center border-b cursor-pointer hover:bg-[#123]"
onClick={()=>setSelected(s)}>
<td>{i+1}</td>
<td>{s.id}</td>
<td>{s.attendance}%</td>
<td>{s.attention}%</td>
<td>{s.behavior}%</td>
<td>{s.overall}%</td>
<td>
{s.behavior<60 ?
<span className="bg-red-600 px-2 rounded">Risk</span>
:
<span className="bg-green-600 px-2 rounded">Good</span>
}
</td>
</tr>
))}
</tbody>
</table>

{/* POPUP */}
{selected && (
<div className="fixed inset-0 bg-black/70 flex justify-center items-center">
<div className="bg-[#0b2236] p-6 rounded w-[300px]">
<h3 className="text-lg mb-2">{selected.id}</h3>
<p>Attendance: {selected.attendance}%</p>
<p>Attention: {selected.attention}%</p>
<p>Behavior: {selected.behavior}%</p>
<p>Overall: {selected.overall}%</p>
<button className="bg-blue-600 px-4 mt-3"
onClick={()=>setSelected(null)}>Close</button>
</div>
</div>
)}

</div>
);
}