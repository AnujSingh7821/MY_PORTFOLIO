import React from 'react'
import './Projects.css'
import Card from '../Card/Card'
import Grocy from "../../assets/grocy12.png"
import AI from "../../assets/aichat.png"
import gym from "../../assets/gym.png"
import bg from "../../assets/bg.png"
import js from "../../assets/js.png"

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)

function Projects() {
  useGSAP(()=>{
    gsap.from("#para",{
      y:100,
            duration:1,
            opacity:0,
            stagger:0.3,
            scrollTrigger:{
                trigger:"#para",
                scroll:"body",
                scrub:2,
                // markers:true,
                start:"top 70%",
                end:"top 30%",
            }
    })
    gsap.from(".slider",{
      x:100,
            duration:1,
            opacity:0,
            stagger:0.3,
            scrollTrigger:{
                trigger:".slider",
                scroll:"body",
                scrub:2,
                // markers:true,
                start:"top 70%",
                end:"top 30%",
            }
    })
  })
  return (
    <div id='projects'>
      <h1 id='para'>2+ Experience In Real World Project</h1>
      <div className="slider">
        <Card title="Grocy Store" image={Grocy}/>
        <Card title="BG Remover" image={bg}/>
        <Card title="Physique Fitness" image={gym}/>
        <Card title="Job Search Engine" image={js}/>
        <Card title="AI ChatBot" image={AI}/>
      </div>
    </div>
  )
}

export default Projects
