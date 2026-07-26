import { useState } from "react";
import { motion } from "framer-motion";


function UnicornGame(){

const [caught,setCaught]=useState(false);


return(

<section className="
min-h-screen
bg-purple-50
py-24
px-6
text-center
relative
overflow-hidden
">


<h2 className="
text-5xl
font-black
text-purple-600
">

صيد اليونيكورن 🦄

</h2>



<p className="
text-xl
mt-5
"

>

بتقدري؟ 

</p>



<motion.button

onClick={()=>setCaught(true)}

animate={{

x:[-100,100,-100]

}}

transition={{

duration:0.8,

repeat:Infinity

}}

className="
text-8xl
mt-20
"

>

🦄

</motion.button>



{

caught &&

<motion.div

initial={{
scale:0
}}

animate={{
scale:1
}}

className="
mt-10
bg-white
rounded-3xl
p-8
shadow-xl
text-2xl
font-bold
"

>

واااو 

<br/>
هي مش مجرد لعبة هي تذكير الك  أنك بتقدري عطول  توصلي  لكل شي بدك ياه 

🦄💛

</motion.div>

}



</section>

)

}


export default UnicornGame;