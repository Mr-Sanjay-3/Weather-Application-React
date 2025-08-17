import React  from 'react'
import YinYang from '../assets/Svgs/yin-yang.svg'
import 'tailwindcss'
import { motion } from 'framer-motion'
import {Link} from '@fluentui/react-link'



const Logo = () => {
  return (
    <>
    <div className='w-full h-full '>
    <Link
    href='https://sanjay-kumar-web.vercel.app'
    target='blank'

    >
        <section className='top-2 left-1 absolute'>
    <motion.img
src={YinYang}
width={25}
animate={{
   rotate:360,
  }}
transition={{duration:1.5, repeat: Infinity, ease:'linear'}}
// onAnimationStart={ ()=> console.log("Animation Started")}
// onAnimationComplete={ ()=> console.log("Animation Complited")}
/>
</section>

</Link>
</div>


    </>
  )
}

export default Logo