export default function Appeals(){

return(
<div className="p-8 text-white">

<h1 className="text-2xl font-bold mb-4">My Appeals</h1>

<div className="bg-[#0b2236] p-6 rounded-xl">

<p>No appeals submitted yet.</p>

<textarea className="w-full bg-black mt-4 p-3 rounded"
placeholder="Write appeal here"/>

<button
onClick={()=>alert("Appeal submitted (demo)")}
className="mt-3 bg-blue-600 px-6 py-2 rounded">

Submit Appeal

</button>

</div>

</div>
);
}
