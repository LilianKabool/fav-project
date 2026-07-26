import { motion } from "framer-motion";


function FloatingEmojis(){


const items=[
"💛",
"✨",
"🌻",
"🦄",
"⭐",
"♾️",
];


return(

<>

{

items.map((item,index)=>(


<motion.div

key={index}

className="
fixed
text-4xl
pointer-events-none
z-20
"

style={{

left:`${10+index*12}%`,

bottom:20

}}

animate={{

y:[0,-300],

opacity:[1,0]

}}

transition={{

duration:5+index,

repeat:Infinity

}}

>

{item}

</motion.div>


))


}

</>


)

}


export default FloatingEmojis;