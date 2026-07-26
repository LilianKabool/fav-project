import { motion } from "framer-motion";
import Confetti from "react-confetti";


function FinalMessage(){

return(

<section

className="
min-h-screen
bg-black
text-white
flex
items-center
justify-center
px-6
relative
overflow-hidden
"

>


<Confetti />



<motion.div

initial={{
opacity:0,
y:50
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:1
}}

className="
max-w-4xl
text-center
"

>



<h2

className="
text-5xl
md:text-6xl
font-black
text-yellow-400
"

>

 💛

</h2>




<p

className="
mt-10
text-xl
md:text-2xl
leading-relaxed
text-gray-100
"

>

اشتقنا جداا


<br/><br/>


اشتقنا للقعدة الحلوة 

<br/><br/>

لتمشاية الجامعة 
<br/><br/>

سندويشة الزعتر أو الحلاوة 
<br/><br/>


مشاويرنا المميزة 

<br/><br/>

لكل مرة تبهدليني لما احكي كتير 
<br/><br/>

لكل مرة علمتيني كيف اكسر  حاجز الخجل و التردد 

<br/>
لكل مرة كنتي لبوة بحياتي و بعدتي كتير أشخاص  غلط عني 

<br/><br/>


لكل نهفة و ضحكة و مزحة 

<br/>

لكل زعل و عصبية و توتر 

<br/>

لكل امتحان و تنسيق الستايل قبل بيوم 

<br/>

لكل ذكرى مرتبطة باسمك

<br/><br/>

متل كل مرة رح قلك : لحسن الحظ عرفتك 
لحسن الحظ تقاطعك طرقاتنا 
<br/><br/>


الخير يرافقك و الفرح و النجاح يرسموا خطواتك 

<br/>
افرحلك بكل شي حلو لأنك بتستاهلي الكون يردلك كل شي قدمتيه 
</p>



<motion.div

animate={{

scale:[1,1.1,1]

}}

transition={{

duration:2,

repeat:Infinity

}}

className="
mt-10
text-4xl
"

>

🦁🦄♾️

</motion.div>



</motion.div>


</section>


)

}


export default FinalMessage;