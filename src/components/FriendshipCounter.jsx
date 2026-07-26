import {useEffect,useState} from "react";


function FriendshipCounter(){

const startDate=new Date("2020-01-01");


const [years,setYears]=useState(0);


useEffect(()=>{


const now=new Date();


const diff=now-startDate;


setYears(

Math.floor(
diff/(1000*60*60*24*365)
)

);


},[]);



return(

<section className="
py-24
text-center
bg-white
">


<h2 className="
text-5xl
font-black
text-yellow-600
">

⏳ رحلة الصداقة

</h2>



<p className="
text-7xl
font-black
mt-10
"

>

{years}

</p>



<p className="
text-2xl
"

>

 سنين بكل المواقف  💛

</p>


</section>

)

}


export default FriendshipCounter;