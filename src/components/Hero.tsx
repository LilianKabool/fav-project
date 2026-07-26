import { motion } from "framer-motion";
import {
  FaInfinity,
  FaStar,
  FaHeart,
  FaBasketballBall,
} from "react-icons/fa";

import {
  GiUnicorn,
  GiLion
} from "react-icons/gi";


const stars = Array.from({length:25});


function Hero(){


return (

<section

id="adventure"

className="
min-h-screen
relative
overflow-hidden
flex
items-center
justify-center
px-6
py-20
gradient
"


>


{/* Background circles */}

<div className="
absolute
w-96
h-96
bg-yellow-300/30
rounded-full
top-10
left-10
blur-3xl
"/>


<div className="
absolute
w-96
h-96
bg-orange-200/40
rounded-full
bottom-10
right-10
blur-3xl
"/>



{/* Floating unicorn */}

<motion.div

animate={{

y:[0,-40,0],

rotate:[-10,10,-10]

}}

transition={{

duration:5,

repeat:Infinity

}}

className="
absolute
top-20
left-10
text-7xl
"

>

🦄

</motion.div>



{/* Infinity */}

<motion.div

animate={{

rotate:360

}}

transition={{

duration:20,

repeat:Infinity,

ease:"linear"

}}

className="
absolute
bottom-20
left-20
text-yellow-500
text-6xl
"

>

<FaInfinity/>

</motion.div>




{/* Heart */}

<motion.div

animate={{

scale:[1,1.4,1]

}}

transition={{

duration:2,

repeat:Infinity

}}

className="
absolute
right-20
bottom-32
text-red-400
text-5xl
"

>

<FaHeart/>

</motion.div>





{/* Stars */}

<div className="
absolute
inset-0
">

{

stars.map((_,index)=>(

<motion.div

key={index}

animate={{

y:[0,-30,0],

opacity:[0.2,1,0.2]

}}

transition={{

duration:2+index/3,

repeat:Infinity

}}

className="
absolute
text-yellow-500
"

style={{

left:`${(index*37)%100}%`,

top:`${(index*53)%100}%`

}}

>

<FaStar/>

</motion.div>


))

}

</div>






{/* Main */}


<div className="
relative
z-10
max-w-6xl
w-full
grid
md:grid-cols-2
gap-16
items-center
">





{/* Image */}


<motion.div

initial={{

opacity:0,

x:-100

}}

whileInView={{

opacity:1,

x:0

}}

viewport={{

once:true

}}

transition={{

duration:1

}}

className="
flex
justify-center
"


>


<div className="
relative
"

>


<motion.div

animate={{

rotate:360

}}

transition={{

duration:15,

repeat:Infinity,

ease:"linear"

}}

className="
absolute
-inset-5
rounded-full
border-4
border-dashed
border-yellow-400
"

/>



<img

src="/images/saba.jpg"

alt="Saba Birthday"

className="
relative
z-10
w-80
h-80
object-cover
rounded-full
border-8
border-white
shadow-2xl
"

/>



<motion.div

animate={{

rotate:[0,10,-10,0]

}}

transition={{

duration:3,

repeat:Infinity

}}

className="
absolute
bottom-2
right-2
z-20
bg-yellow-400
p-5
rounded-full
text-4xl
shadow-xl
"

>

🦁

</motion.div>



</div>


</motion.div>








{/* Text */}


<motion.div

initial={{

opacity:0,

x:100

}}

whileInView={{

opacity:1,

x:0

}}

viewport={{

once:true

}}

transition={{

duration:1

}}

className="
text-center
md:text-left
"

>


<div className="
flex
justify-center
md:justify-start
gap-5
text-4xl
text-yellow-600
"

>

<GiLion/>

<GiUnicorn/>

<FaBasketballBall/>

</div>




<h1 className="
text-5xl
md:text-7xl
font-black
mt-6
text-yellow-600
"

>

Happy Birthday

<br/>

<span className="
text-black
">

للإنسانة الوحيدة يلي مستحيل انسى عيد ميلادها  💛

</span>


</h1>




<p className="
mt-6
text-xl
text-gray-700
leading-relaxed
"

>

لأجمل لبوة عرفتها 🦁

<br/>

أورع مصممة بلمساتها بتخلي كل شي حلو حتى حياتي 🎨

<br/>

  صاحبة الطاقة اللانهائية  و الضحكة الصادقة ♾️

<br/>

وحبيبة اليونيكورن الرسمية 🦄

<br/>
شبيهة إحساس عمرو دياب و أناقة ألحان إياد ريماوي 💛
</p>




<motion.button

whileHover={{

scale:1.1

}}

whileTap={{

scale:.9

}}

onClick={()=>{

document
.getElementById("funny-test")
?.scrollIntoView({

behavior:"smooth"

})

}}

className="
mt-10
bg-yellow-400
px-10
py-4
rounded-full
font-black
text-lg
shadow-xl
"

>
  يلا نعرف  شوية شغلات عن أم جوفاني 🦄✨

</motion.button>



</motion.div>



</div>



</section>


)

}


export default Hero;