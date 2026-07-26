import { motion } from "framer-motion";


const cards=[

{
icon:"🦁",
title:"ملكة الأسد",
text:"ثقة بالنفس فوق الحد المسموح. الأسد نفسه يقول لها خففي شوي 😂"
},

{
icon:"🎨",
title:"UI/UX Queen",
text:"تشوف الزر مو زر... تشوف قصة وتجربة ومشاعر."
},

{
icon:"💃",
title:"Zumba Energy",
text:"طاقة تكفي لشحن مدينة كاملة."
},

{
icon:"🏀",
title:"Basketball Star",
text:"حتى الكرة تخاف تضيع أمام مهاراتها."
},

{
icon:"🦄",
title:"Unicorn Lover",
text:" صاحبة  الخيال و التميز ك وحيد القرن."
},

{
icon:"♾️",
title:"Infinity",
text:"الضحك والطاقة والحب عندها بلا نهاية."
}

];



function FlipCards(){


return(

<section

className="
min-h-screen
py-24
px-6
bg-white
"

>


<h2 className="
text-center
text-5xl
font-black
text-yellow-600
"

>

شو بمثل  كل رمز بتحبو صبا ؟ ✨

</h2>



<div className="
max-w-6xl
mx-auto
grid
md:grid-cols-3
gap-8
mt-16
"


>


{

cards.map((card,index)=>(


<motion.div

key={index}

whileHover={{
rotateY:180
}}

transition={{

duration:.6

}}

className="
card
text-center
cursor-pointer
"

>


<div className="
text-6xl
"

>

{card.icon}

</div>



<h3 className="
text-2xl
font-black
mt-5
"

>

{card.title}

</h3>


<p className="
mt-4
text-gray-600
"

>

{card.text}

</p>


</motion.div>


))


}


</div>



</section>


)

}


export default FlipCards;