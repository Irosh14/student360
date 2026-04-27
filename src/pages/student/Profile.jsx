export default function Profile() {

const student = {
 name:"J G A I M Pathmasiri",
 reg:"ITBIN-2211-0320",
 email:"irosh661@gmail.com",
 degree:"BSc IT",
 year:"Final Year"
};

return (
<div className="p-8 text-white">

<h1 className="text-2xl font-bold mb-6">My Profile</h1>

<div className="bg-[#0b2236] p-6 rounded-xl max-w-xl">

<p><b>Name:</b> {student.name}</p>
<p><b>Registration:</b> {student.reg}</p>
<p><b>Email:</b> {student.email}</p>
<p><b>Degree:</b> {student.degree}</p>
<p><b>Year:</b> {student.year}</p>

</div>

</div>
);
}
