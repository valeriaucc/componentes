export default function PaymentForm(){

return(

<div className="bg-white rounded-3xl shadow-2xl overflow-hidden">


{/* HEADER */}

<div className="p-6 border-b">

<div className="flex items-center gap-3">

<div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">

S

</div>

<div>

<p className="text-sm text-gray-400">

STEP 4 / 5

</p>

<h2 className="font-bold">

Payment Details

</h2>

</div>

</div>


{/* LINEA AZUL */}

<div className="h-1 bg-blue-600 mt-4"></div>


</div>



{/* FORM */}

<div className="p-6 flex flex-col gap-5">


{/* CARD DETAILS */}

<p className="text-xs font-bold text-gray-500">

CARD DETAILS

</p>



<input
className="border p-3 rounded-md"
placeholder="Alex Parkinson"
/>



{/* CARD NUMBER */}

<div className="border-b pb-2">

<div className="flex gap-3 items-center">

<div className="w-6 h-4 bg-blue-600 rounded"></div>

<input
className="outline-none w-full"
placeholder="4858 3445"
/>

</div>

</div>



{/* EXPIRY CVV */}

<div className="flex gap-3">


<input
className="border p-3 rounded-md w-1/2"
placeholder="Expiry"
/>


<input
className="border p-3 rounded-md w-1/2"
placeholder="CVV"
/>


</div>



{/* BILLING */}

<p className="text-xs font-bold text-gray-500 mt-2">

BILLING ADDRESS

</p>



<input
className="border p-3 rounded-md"
placeholder="Street Address"
/>



<div className="flex gap-3">


<input
className="border p-3 rounded-md w-1/2"
placeholder="City"
/>


<input
className="border p-3 rounded-md w-1/2"
placeholder="State"
/>


</div>



{/* BUTTONS */}

<div className="flex justify-between mt-4">


<button className="border px-6 py-2 rounded-lg">

← Previous

</button>



<button className="bg-blue-600 text-white px-6 py-2 rounded-lg">

Next →

</button>


</div>


</div>


</div>

)
}