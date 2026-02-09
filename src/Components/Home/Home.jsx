import React from "react";
import "./Home.css";
import me from "../../assets/Profile123.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Typewriter } from "react-simple-typewriter";
import { Link } from "react-scroll";


function Home() {
  useGSAP(()=>{
    let tl1 = gsap.timeline()
    tl1.from(".line1",{
      y:80,
      duration:1,
      opacity:0,
    })
    tl1.from(".line2",{
      y:80,
      duration:1,
      opacity:0,
    })
    tl1.from(".line3",{
      y:80,
      duration:1,
      opacity:0,
    })
    gsap.from(".righthome img",{
      x:200,
      duration:3,
      opacity:0,
    })

  })

  return (
    <div id="home">
      <div className="lefthome">
        <div className="homedetails">
          <div className="line1">I'M</div>
          <div className="line2">ANUJ SINGH</div>
          <div className="line3">
            {/* text={["WEB DEVELOPER","WEB DESIGNER","REACT DEVELOPER"]} */}
            <Typewriter
              words={["Web Developer", "React Developer", "Frontend Engineer"]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </div>
          <Link
                    to="contact"
                    activeClass="active"
                    spy={true}
                    smooth={true}
                    duration={500}
                  ><button>HIRE ME</button></Link>
        </div>
      </div>

      <div className="righthome">
        <img src={me} />
      </div>
    </div>
  );
}

export default Home;
