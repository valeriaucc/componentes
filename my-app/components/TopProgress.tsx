export default function TopProgress() {

return (

<div className="w-full flex justify-center">


{/* PILL CARD */}

<div className="bg-white shadow-md rounded-full px-12 py-6 w-[900px]">


{/* GRID HORIZONTAL */}

<div className="grid grid-cols-4 items-center relative">


{/* LINES */}

<div className="absolute top-5 left-0 right-0 flex">

<div className="w-1/4 h-[3px] bg-green-500"></div>

<div className="w-1/4 h-[3px] bg-blue-500"></div>

<div className="w-1/4 border-t-2 border-dashed border-gray-300"></div>

<div className="w-1/4"></div>

</div>



{/* STEP 1 */}

<div className="flex flex-col items-center gap-1 relative z-10">


<div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center">

✓

</div>


<p className="text-xs text-gray-400">

STEP 1

</p>


<p className="font-semibold">

Card Details

</p>


<span className="text-xs bg-green-100 text-green-600 px-3 py-1 rounded-full">

Completed

</span>


</div>



{/* STEP 2 */}

<div className="flex flex-col items-center gap-1 relative z-10">


<div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center">

✓

</div>


<p className="text-xs text-gray-400">

STEP 2

</p>


<p className="font-semibold">

Form Review

</p>


<span className="text-xs bg-green-100 text-green-600 px-3 py-1 rounded-full">

Completed

</span>


</div>



{/* STEP 3 ACTIVE */}

<div className="flex flex-col items-center gap-1 relative z-10">


<div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center">



</div>


<p className="text-xs text-gray-400">

STEP 3

</p>


<p className="font-semibold">
    
Authenticate OTP

</p>


<span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">

In Progress

</span>


</div>



{/* STEP 4 */}

<div className="flex flex-col items-center gap-1 relative z-10">


<div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">


{/* GRID ICON */}

<div className="grid grid-cols-3 gap-[2px]">


<div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>
<div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>
<div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>

<div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>
<div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>
<div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>


</div>


</div>


<p className="text-xs text-gray-400">

STEP 4

</p>


<p className="font-semibold text-gray-400">

Create Code

</p>


<span className="text-xs bg-gray-100 text-gray-400 px-3 py-1 rounded-full">

Pending

</span>


</div>


</div>


</div>


</div>

)
}