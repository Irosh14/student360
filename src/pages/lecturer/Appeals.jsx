import { useState } from "react";

export default function Appeals(){

const appealsDemo=[
{student:"J G A I M Pathmasiri",reason:"Behavior score incorrect"},
{student:"Amal",reason:"Attendance missing"},
{student:"Silva",reason:"Exam behavior misunderstood"}
];

return(

<div className="p-6 text-white">

<h2 className="text-xl mb-4">Student Appeals</h2>

{appealsDemo.map((a,i)=>(
<div key={i} className="bg-[#0b2236] p-4 mb-3 rounded">
<p><b>{a.student}</b></p>
<p>{a.reason}</p>

<button className="bg-green-600 px-3 py-1 mt-2 rounded">
Mark Reviewed
</button>

</div>
))}

</div>
);
}
