import { useEffect, useRef, useState } from "react";
import { FaMusic } from "react-icons/fa";


function MusicPlayer(){

const audioRef=useRef(null);

const [play,setPlay]=useState(false);


useEffect(()=>{

if(play){

audioRef.current.play();

}else{

audioRef.current.pause();

}

},[play]);



return(

<div className="
fixed
bottom-5
left-5
z-50
">


<audio
ref={audioRef}
loop
src="/birthday.mp3"
/>


<button

onClick={()=>setPlay(!play)}

className="
bg-yellow-400
p-4
rounded-full
shadow-xl
text-xl
hover:scale-110
transition
"

>

<FaMusic/>

</button>


</div>

)

}


export default MusicPlayer;