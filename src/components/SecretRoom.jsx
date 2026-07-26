import { useState } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { FaLockOpen } from "react-icons/fa";


function SecretRoom() {

    const [open, setOpen] = useState(false);

    const [love, setLove] = useState(false);


    return (

        <section

            className="
min-h-screen
bg-gradient-to-br
from-yellow-100
to-pink-100
py-24
px-6
flex
justify-center
items-center
relative
overflow-hidden
"

        >


            {
                love && <Confetti />
            }



            <div className="
max-w-4xl
text-center
"

            >{!open ? (<>
                <motion.div animate={{ rotate: [0, 10, -10, 0] }}

                    transition={{
                        duration: 2,
                        repeat: Infinity
                    }}

                    className="
text-yellow-500
text-8xl
flex
justify-center
"

                >

                    🔐

                </motion.div>



                <h2 className="
text-5xl
font-black
mt-8
text-yellow-700
"

                >

                    غرفة سرية جداً

                </h2>



                <p className="
text-xl
mt-5
"

                >

                    ممنوع الدخول...

                   إلا إذا كنتي  بتحبي تختصري صبا بكم عبارة 😌

                </p>



                <button

                    onClick={() => setOpen(true)}

                    className="
mt-10
bg-yellow-400
px-10
py-4
rounded-full
font-black
text-xl
shadow-xl
hover:scale-110
transition
flex
gap-3
mx-auto
"

                >

                    <FaLockOpen />

                   جاهزة؟😎

                </button>


            </>
            ) : (<>

                <motion.div

                    initial={{
                        scale: 0
                    }}

                    animate={{
                        scale: 1
                    }}

                >

                    <div className="
text-7xl
"

                    >

                     

                    </div>


                    <h2 className="
text-5xl
font-black
mt-6
text-yellow-700
"

                    >

                       💛

                    </h2>



                    <div className="
mt-10
grid
md:grid-cols-3
gap-6
"

                    >



                        <div className="
bg-white
rounded-3xl
p-6
shadow-xl
"

                        >

                            ⭐

                            <h3 className="
font-black
text-xl
"

                            >

                                حقيقة رقم 1

                            </h3>


                            <p>
بين القوة والحنان... اختارت  أنها تكون الثنين.
                            </p>


                        </div>




                        <div className="
bg-white
rounded-3xl
p-6
shadow-xl
"

                        >

                            🦄

                            <h3 className="
font-black
text-xl
"

                            >

                                حقيقة رقم 2

                            </h3>


                            <p>

                               إذا فقدت الإيمان بقوتك و قدرتك ... صبا عطول بتذكرك أنك قدها

                            </p>


                        </div>





                        <div className="
bg-white
rounded-3xl
p-6
shadow-xl
"

                        >

                            🦁

                            <h3 className="
font-black
text-xl
"

                            >

                                حقيقة رقم 3

                            </h3>


                            <p>
بتترك مساحة للناس يحكوا، لأن عندها إيمان إن كل شخص عنده قصة بتستاهل تنسمع   

                            </p>


                        </div>



                    </div>




                </motion.div>


             
</>
               )

}


            </div>


        </section>

    )

}


export default SecretRoom;