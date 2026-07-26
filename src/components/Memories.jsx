import {motion} from "framer-motion";


const photos=[

"/images/1.jpg",
"/images/2.jpg",
"/images/3.jpg"

];


function Memories(){


return(

<section className="
min-h-screen
py-24
px-6
bg-yellow-50
">


<h2 className="
text-center
text-5xl
font-black
text-yellow-600
">

قسم الذكريات بينا ما بيخلص بس يمكن هال3 صور بيختصروا كتير أوقات 
الهدوء وقت الضجة 
الفرح وقت الزعل 
المستمع وقت الحكي 
الداعم بكل لحظة  فقدان أمل 
</h2>



<div className="
max-w-5xl
mx-auto
grid
md:grid-cols-3
gap-8
mt-16
">


{

photos.map((img,i)=>(


<motion.img

key={i}

whileHover={{

scale:1.1,

rotate:i%2?5:-5

}}

src={img}

className="
rounded-3xl
shadow-xl
h-80
w-full
object-cover
"

/>


))

}


</div>


</section>


)

}


export default Memories;