import { motion } from "framer-motion";
import { GiLion } from "react-icons/gi";


function LionMeter(){

return(

<section className="
min-h-screen
py-24
px-6
bg-yellow-100
flex
items-center
justify-center
">


<div className="
max-w-3xl
w-full
text-center
">


<motion.div

animate={{
rotate:[0,10,-10,0]
}}

transition={{
duration:2,
repeat:Infinity
}}

className="
flex
justify-center
text-yellow-600
text-8xl
"

>

<GiLion/>

</motion.div>



<h2 className="
text-5xl
font-black
mt-8
text-yellow-700
">

مقياس الأسدية 🦁

</h2>



<p className="
text-xl
font-bold
mt-5
"

>

 اللله يستر جاري حساب مستوى الثقة بالنفس...

</p>



<div className="
mt-10
bg-white
rounded-full
h-8
overflow-hidden
shadow-xl
"


>


<motion.div

initial={{
width:0
}}

whileInView={{
width:"100%"
}}

transition={{
duration:3
}}

className="
h-full
bg-yellow-400
rounded-full
"

/>


</div>



<motion.h3

initial={{
opacity:0
}}

whileInView={{
opacity:1
}}

transition={{
delay:3
}}

className="
mt-8
text-4xl
font-black
"

>

999999%

</motion.h3>



<p className="
text-2xl
font-bold
mt-4
"

>
 القيمة أكبر من الحد المسموح !!!!
 هدي عليناااااا  معلم 
</p>



</div>

</section>

)

}


export default LionMeter;