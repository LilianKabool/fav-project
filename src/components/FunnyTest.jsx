import { useState } from "react";
import { motion } from "framer-motion";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";


function FunnyTest(){


const [answer,setAnswer]=useState(null);


const options=[
{
text:"💛 الأصفر",
correct:true
},
{
text:"💙 الأزرق",
correct:false
},
{
text:"💚 الأخضر",
correct:false
},
{
text:"🖤 الأسود",
correct:false
}
];


return(

<section

id="funny-test"

className="
min-h-screen
py-24
px-6
bg-yellow-50
flex
items-center
justify-center
"


>


<div className="
max-w-4xl
w-full
text-center
"


>


<motion.h2

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

className="
text-5xl
font-black
text-yellow-600
"

>

منبلش بأول تفصيل ؟

</motion.h2>



<p className="
text-2xl
mt-5
font-bold
"

>

اختاري  قلبك شو بقلك!

</p>



<div className="
grid
md:grid-cols-2
gap-5
mt-12
"

>

{

options.map((item,index)=>(


<motion.button

key={index}

whileHover={{

scale:1.05

}}

onClick={()=>setAnswer(item.correct)}

className="
bg-white
rounded-3xl
p-8
text-xl
font-bold
shadow-lg
hover:bg-yellow-100
"

>

{item.text}

</motion.button>


))

}


</div>





{

answer!==null &&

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
"


>

{

answer ?

<>

<FaCheckCircle

className="
mx-auto
text-green-500
text-5xl
"

/>


<h3 className="
text-3xl
font-black
mt-5
"

>

صح 💛


</h3>


<p className="
mt-3
text-xl
"

>

أهم تفصيل بحياة الأشقر  🦄

</p>


</>


:

<>


<FaTimesCircle

className="
mx-auto
text-red-500
text-5xl
"

/>


<h3 className="
text-3xl
font-black
mt-5
"

>

خطأ ❌

 عفواا؟؟؟؟؟؟؟

</h3>


<p className="
mt-3
text-xl
"

>

إعادة المحاولة مطلوبة فوراً 😌

</p>


</>


}


</motion.div>


}



</div>



</section>


)


}


export default FunnyTest;