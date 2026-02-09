import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import mern from "../../assets/mern2.png"
import git from "../../assets/git.png"
import sql from "../../assets/sql.png"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)



function About() {

    useGSAP(()=>{
        gsap.from(".circle",{
            x:-100,
            duration:1,
            opacity:0,
            stagger:0.3,
            scrollTrigger:{
                trigger:".circle",
                scroll:"body",
                scrub:2,
                // markers:true,
                start:"top 70%",
                end:"top 30%",
            }
        })
        gsap.from(".line",{
            x:-100,
            duration:1,
            opacity:0,
            stagger:0.3,
            scrollTrigger:{
                trigger:".line",
                scroll:"body",
                scrub:2,
                // markers:true,
                start:"top 70%",
                end:"top 30%",
            }
        })
        gsap.from(".about-details h1",{
            x:-100,
            duration:1,
            opacity:0,
            stagger:0.3,
            scrollTrigger:{
                trigger:".about-details h1",
                scroll:"body",
                scrub:2,
                // markers:true,
                start:"top 70%",
                end:"top 30%",
            }
        })
        gsap.from(".about-details ul",{
            y:100,
            duration:1,
            opacity:0,
            stagger:0.3,
            scrollTrigger:{
                trigger:".about-details ul",
                scroll:"body",
                scrub:2,
                // markers:true,
                start:"top 70%",
                end:"top 30%",
            }
        })

        gsap.from(".rightabout",{
            x:100,
            duration:1,
            opacity:0,
            stagger:0.3,
            scrollTrigger:{
                trigger:".rightabout",
                scroll:"body",
                scrub:2,
                // markers:true,
                start:"top 70%",
                end:"top 30%",
            }
        })
    })
  return (
    <div id='about'>


    <div className='leftabout'>
        <div className="circle-line">
        <div className="circle"></div>
        <div className="line"></div>
        <div className="circle"></div>
        <div className="line"></div>
        <div className="circle"></div>
    </div>
    <div className="about-details">
        <div className="personal-details">
            <h1>Personal Info</h1>
            <ul>
                <li>
                    <span>Name</span>: Anuj Singh
                </li>
                <li>
                    <span>Age</span>: 25
                </li>
                <li>
                    <span>Gender</span>: Male
                </li>
                <li>
                    <span>Language Known</span>: Hindi , English 
                </li>
            </ul>
        </div>
        <div className="education-details">
            <h1>Eduction</h1>
            <ul>
                <li>
                    <span>Graduaion</span>: BCA (RU)
                </li>
                <li>
                    <span>Post-Graduation</span>: MCA (AU)
                </li>
                <li>
                    <span>Percentage</span>: 64%
                </li>
                <li>
                    <span>University</span>: Apex University
                </li>
            </ul>
        </div>
        <div className="skills-details">
            <h1>Skills</h1>
            <ul>
                <li>
                     MERN STACK WEB DEVELOPER
                </li>
                <li>
                     GIT & GIT HUB
                </li>
                <li>
                     Docker
                </li>
                <li>
                     DSA
                </li>
            </ul>
        </div>
    </div>
    </div>
    


    <div className='rightabout'>
        <Card title='Mern Stack WebDeveloper' image={mern}/>
        <Card title='GIT & GITHUB, DOCKER' image={git}/>
        <Card title='SQL' image={sql}/>
    </div>
      
    </div>
  )
}

export default About
