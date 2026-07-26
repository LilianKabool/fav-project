import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import { Sparkles, AlertTriangle, Heart, PartyPopper } from "lucide-react";


function Intro(){

const [loading,setLoading]=useState(true);
const [progress,setProgress]=useState(0);
const [start,setStart]=useState(false);


useEffect(()=>{

let value=0;

const timer=setInterval(()=>{

value+=10;

setProgress(value);


if(value>=100){

clearInterval(timer);

setTimeout(()=>{

setLoading(false);

},700)

}


},250);


return()=>clearInterval(timer);


},[]);



const emojis=[
"💛",
"✨",
"🦄",
"⭐",
"🌻",
"♾️",
];


return(

<AnimatePresence>


{!start && (

<motion.section

initial={{opacity:1}}

exit={{
opacity:0,
scale:1.2
}}

transition={{
duration:0.8
}}

className="
fixed
inset-0
z-50
min-h-screen
flex
items-center
justify-center
bg-gradient-to-br
from-yellow-200
via-yellow-100
to-orange-100
overflow-hidden
"


>


{!loading && <Confetti/>}



{/* Floating emojis */}

{
emojis.map((item,index)=>(

<motion.div

key={index}

className="
absolute
text-5xl
"

style={{

left:`${10+index*12}%`

}}

animate={{

y:[0,-40,0],

rotate:[0,20,-20,0]

}}

transition={{

duration:3+index,
repeat:Infinity

}}

>

{item}

</motion.div>


))
}



<div className="
text-center
px-6
max-w-xl
">


{loading ? (

<>

<motion.div

animate={{

rotate:360

}}

transition={{

duration:10,

repeat:Infinity,

ease:"linear"

}}

className="
mx-auto
w-fit
text-yellow-500
"

>

<Sparkles size={80}/>

</motion.div>



<h1 className="
text-4xl
font-black
mt-8
text-yellow-700
">

جاري تجهيز مفاجأة صبا...

</h1>



<div className="
mt-8
w-full
h-5
bg-white
rounded-full
overflow-hidden
shadow-lg
">


<motion.div

className="
h-full
bg-yellow-400
"

animate={{

width:`${progress}%`

}}

>

</motion.div>


</div>



<p className="
mt-4
text-xl
font-bold
">

{progress}%

</p>


</>


):(


<>


<motion.div

initial={{
scale:0
}}

animate={{
scale:1
}}

className="
text-yellow-500
flex
justify-center
"

>

<PartyPopper size={80}/>


</motion.div>




<h1

className="
text-5xl
font-black
text-yellow-700
mt-5
"

>

⚠️ تحذير مهم

</h1>



<motion.div

initial={{
y:30,
opacity:0
}}

animate={{
y:0,
opacity:1
}}

className="
bg-white/70
backdrop-blur
rounded-3xl
p-8
mt-6
shadow-xl
"

>


<AlertTriangle

className="
mx-auto
text-orange-500
mb-4
"

/>



<p className="
text-2xl
font-bold
leading-relaxed
">


هذا الموقع يحتوي على:

<br/>

💛 كمية جمال زائدة

<br/>

🦄 مستوى عالي من اللطافة

<br/>

وصف فتاة قد تدهشك أنها حقيقة 😌
<br/>

✨ وقد يسبب ابتسامة إجبارية


</p>


</motion.div>




<button

onClick={()=>setStart(true)}

className="
mt-8
bg-yellow-400
hover:bg-yellow-500
text-black
font-black
text-xl
px-10
py-4
rounded-full
shadow-xl
hover:scale-110
transition
flex
items-center
gap-3
mx-auto
"


>

<Heart fill="black"/>

أنتي صبا ؟ إذا أي اكبسي هون إذا لا أمري ل الله كمان اكبسي هون  😌

</button>



</>


)}


</div>


</motion.section>

)}


</AnimatePresence>


)


}


export default Intro;