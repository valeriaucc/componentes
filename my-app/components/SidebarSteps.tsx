export default function SidebarSteps() {

return (

<div className="relative w-[320px] h-[720px]">


{/* BACKGROUND GRADIENT */}

<div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-indigo-100 rounded-3xl"></div>



{/* CARD */}

<div className="absolute inset-4 bg-white rounded-[32px] shadow-xl flex flex-col justify-between p-10">


{/* TOP SECTION */}

<div>


{/* HEADER ICON */}

<div className="mb-12">

<div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">

<div className="w-2.5 h-2.5 bg-white rounded-full"></div>

</div>

</div>



{/* STEPPER */}

<div className="relative">


{/* VERTICAL LINE */}

<div className="absolute left-[18px] top-2 bottom-2 w-[2px] bg-green-500"></div>



<div className="flex flex-col gap-10">


{/* STEP 1 */}

<div className="flex items-center gap-6">


<div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center text-white text-sm">

✓

</div>


<div>

<p className="text-xs text-gray-400">

STEP 1

</p>

<p className="font-semibold text-gray-900">

Basic Details

</p>

</div>


</div>



{/* STEP 2 */}

<div className="flex items-center gap-6">


<div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center text-white text-sm">

✓

</div>


<div>

<p className="text-xs text-gray-400">

STEP 2

</p>

<p className="font-semibold text-gray-900">

Company Details

</p>

</div>


</div>



{/* STEP 3 ACTIVE */}

<div className="flex items-center gap-6">


<div className="relative w-12 h-12">


<div className="absolute inset-0 border-4 border-blue-600 rounded-full"></div>


<div className="absolute inset-2 bg-blue-600 rounded-full flex items-center justify-center">


<div className="grid grid-cols-2 gap-1">

<div className="w-1.5 h-1.5 bg-white rounded-full"></div>
<div className="w-1.5 h-1.5 bg-white rounded-full"></div>
<div className="w-1.5 h-1.5 bg-white rounded-full"></div>
<div className="w-1.5 h-1.5 bg-white rounded-full"></div>

</div>

</div>

</div>



<div>

<p className="text-xs text-gray-400">

STEP 3

</p>

<p className="font-bold text-black">

Subscription plan

</p>

</div>


</div>



{/* STEP 4 DISABLED */}

<div className="flex items-center gap-6 opacity-40">


<div className="w-9 h-9 border border-gray-300 rounded-full flex items-center justify-center text-gray-400">

$

</div>


<div>

<p className="text-xs">

STEP 4

</p>

<p>

Payment details

</p>

</div>


</div>



</div>


</div>


</div>



{/* FOOTER HELP CARD */}

<div className="bg-white border rounded-2xl p-5 shadow-md">


<div className="flex gap-3 items-center">


<div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">

?

</div>


<div>

<p className="text-sm text-gray-500">

Having troubles?

</p>

<p className="font-semibold text-blue-600">

Contact us

</p>

</div>


</div>


</div>


</div>



{/* GEOMETRIC SHAPE */}

<div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-300 opacity-30 rotate-45 rounded-xl"></div>



</div>

);
}