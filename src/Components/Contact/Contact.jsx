import React from "react";
import "./Contact.css";
import con from "../../assets/contact2.png";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

function Contact() {
  useGSAP(() => {
    gsap.from(".leftcontact", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 0.3,
      scrollTrigger: {
        trigger: ".leftcontact",
        scroll: "body",
        scrub: 2,
        // markers:true,
        start: "top 70%",
        end: "top 30%",
      },
    });

    gsap.from(".rightcontact", {
      x: 100,
      duration: 1,
      opacity: 0,
      stagger: 0.3,
      scrollTrigger: {
        trigger: ".rightcontact",
        scroll: "body",
        scrub: 2,
        // markers:true,
        start: "top 70%",
        end: "top 30%",
      },
    });
  });
  return (
    <div id="contact">
      <div className="leftcontact">
        <img src={con} />
      </div>
      <div className="rightcontact">
        <form action="https://formspree.io/f/mzdapljb" method="POST">
          <input type="text" placeholder="Enter Name" name="name" />
          <input type="email" placeholder="Enter Email" name="email" />
          <input type="text" placeholder="Enter Company Name" name="company" />
          <input
            type="tel"
            maxLength={10}
            pattern="[0-9]{10}"
            placeholder="Enter Contact Number"
            name="contact"
          />
          <textarea
            id="textarea"
            placeholder="Wanna Write Something"
            name="message"
          />
          <input type="submit" id="btn" value="Submit" />
        </form>
      </div>
    </div>
  );
}

export default Contact;
