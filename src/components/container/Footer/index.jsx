import React from "react";
import "./styles.scss";
import { socialIcons } from "../../../Data";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.div
      viewport={{ once: true }}
      initial={{ opacity: 0 }}
      whileInView={{
        opacity: 1,
      }}
      transition={{ duration: 1.5 }}
      className='footer'
    >
      <div className='copyright'>
        <p>Copyright&copy;2023 All rights reserved.</p>
      </div>
      <div className='followMe'>
        <h4>Follow Me</h4>
        <div className='stick'></div>
        <div className='social_icons'>
          {socialIcons.map((socialIcon, index) => {
            return <div key={index}>{socialIcon}</div>;
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default Footer;
