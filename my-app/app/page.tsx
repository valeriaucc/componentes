import SidebarSteps from "@/components/SidebarSteps";
import TopProgress from "@/components/TopProgress";
import CardProgress from "@/components/CardProgress";
import ReviewCard from "@/components/ReviewCard";
import PaymentForm from "@/components/PaymentForm";

export default function Page() {

return(

<main className="min-h-screen bg-gradient-to-br from-slate-200 to-blue-200 p-10">


{/* GRID */}

<div className="grid grid-cols-12 gap-8 max-w-7xl mx-auto">


{/* SIDEBAR */}

<div className="col-span-3">

<SidebarSteps/>

</div>



{/* CONTENIDO CENTRAL */}

<div className="col-span-6 flex flex-col gap-6">


<TopProgress/>


<div className="grid grid-cols-2 gap-6">

<CardProgress/>

<ReviewCard/>

</div>


</div>



{/* FORM */}

<div className="col-span-3">

<PaymentForm/>

</div>


</div>


</main>

)

}