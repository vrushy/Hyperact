import React, { useState } from 'react';
import styles from './Vision.module.css';

export default function Vision() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, message });
    alert('Thank you! We will get back to you soon.');
    setEmail('');
    setMessage('');
  };

  return (
    <section className={styles.visionSection} id="vision">
      {/* Decorative background streaks with inline SVG containing the floating star */}
      <div className={styles.streaksContainer}>
        <svg
          viewBox="0 0 1300 757"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          className={styles.backgroundSvg}
        >
          <g clipPath="url(#clip0_116_900)">
            <rect width="1300" height="757" fill="#22291A"/>
            <g filter="url(#filter0_f_116_900)">
              <rect x="831" y="302.462" width="56" height="48.0755" fill="#87DB1C"/>
            </g>
            <g filter="url(#filter1_f_116_900)">
              <rect x="927" y="157.302" width="365.64" height="91" transform="rotate(-42.9864 927 157.302)" fill="#87DB1C" fillOpacity="0.56"/>
            </g>
            <g filter="url(#filter2_f_116_900)">
              <rect x="947.633" y="399.42" width="365.64" height="91" transform="rotate(51.0136 947.633 399.42)" fill="#87DB1C" fillOpacity="0.56"/>
            </g>
            <g filter="url(#filter3_f_116_900)">
              <rect x="385.73" y="676.48" width="365.64" height="91" transform="rotate(-37.3822 385.73 676.48)" fill="#87DB1C" fillOpacity="0.56"/>
            </g>
            <g filter="url(#filter4_f_116_900)">
              <rect x="681.91" y="213.234" width="365.64" height="91" transform="rotate(-133.224 681.91 213.234)" fill="#87DB1C" fillOpacity="0.56"/>
            </g>
            <g clipPath="url(#clip1_116_900)">
              <path d="M761.418 220.216C329.283 -205.63 -279.944 -288.11 -599.329 35.9912C-279.944 -288.11 -371.347 -896.063 -803.482 -1321.91C-371.347 -896.063 237.88 -813.582 557.265 -1137.68C237.88 -813.582 329.283 -205.63 761.418 220.216Z" fill="url(#paint0_linear_116_900)"/>
              <path d="M970.907 442.452C1403.04 868.298 1494.44 1476.25 1175.06 1800.35C1494.44 1476.25 2103.67 1558.73 2535.81 1984.58C2103.67 1558.73 2012.27 950.779 2331.65 626.677C2012.27 950.779 1403.04 868.298 970.907 442.452Z" fill="url(#paint1_linear_116_900)"/>
              <path d="M757.213 433.906C331.367 866.041 248.887 1475.27 572.988 1794.65C248.887 1475.27 -359.066 1566.67 -784.912 1998.81C-359.066 1566.67 -276.585 957.444 -600.687 638.059C-276.585 957.444 331.367 866.041 757.213 433.906Z" fill="url(#paint2_linear_116_900)"/>
              <path d="M979.451 224.411C1405.3 -207.724 2013.25 -299.126 2337.35 20.2581C2013.25 -299.126 2095.73 -908.354 2521.58 -1340.49C2095.73 -908.354 1487.78 -816.951 1163.68 -1136.34C1487.78 -816.951 1405.3 -207.724 979.451 224.411Z" fill="url(#paint3_linear_116_900)"/>
            </g>

            {/* Floating 3D Green Star placed exactly on top of the background star */}
            <g transform="translate(802.873, 267.628)">
              <g className="animate-float" style={{ transformOrigin: '60px 60px' }}>
                <path
                  d="M60 10 L75 45 L110 45 L82 68 L92 102 L60 80 L28 102 L38 68 L10 45 L45 45 Z"
                  fill="url(#inlineStarGrad)"
                  filter="url(#inlineStarGlow)"
                  stroke="#B5E550"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </g>
            </g>
          </g>
          <defs>
            <radialGradient id="inlineStarGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#d2f280" />
              <stop offset="60%" stopColor="#B5E550" />
              <stop offset="100%" stopColor="#709924" />
            </radialGradient>
            <filter id="inlineStarGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="10" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            <filter id="filter0_f_116_900" x="762.743" y="234.205" width="192.513" height="184.589" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="backgroundImageFix"/>
              <feBlend mode="normal" in="SourceGraphic" in2="backgroundImageFix" result="shape"/>
              <feGaussianBlur stdDeviation="34.1283" result="effect1_foregroundBlur_116_900"/>
            </filter>
            <filter id="filter1_f_116_900" x="627" y="-392" width="929.517" height="915.87" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="backgroundImageFix"/>
              <feBlend mode="normal" in="SourceGraphic" in2="backgroundImageFix" result="shape"/>
              <feGaussianBlur stdDeviation="150" result="effect1_foregroundBlur_116_900"/>
            </filter>
            <filter id="filter2_f_116_900" x="576.899" y="99.4199" width="900.771" height="941.461" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="backgroundImageFix"/>
              <feBlend mode="normal" in="SourceGraphic" in2="backgroundImageFix" result="shape"/>
              <feGaussianBlur stdDeviation="150" result="effect1_foregroundBlur_116_900"/>
            </filter>
            <filter id="filter3_f_116_900" x="85.7305" y="154.49" width="945.787" height="894.299" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="backgroundImageFix"/>
              <feBlend mode="normal" in="SourceGraphic" in2="backgroundImageFix" result="shape"/>
              <feGaussianBlur stdDeviation="150" result="effect1_foregroundBlur_116_900"/>
            </filter>
            <filter id="filter4_f_116_900" x="131.499" y="-415.521" width="916.72" height="928.756" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="backgroundImageFix"/>
              <feBlend mode="normal" in="SourceGraphic" in2="backgroundImageFix" result="shape"/>
              <feGaussianBlur stdDeviation="150" result="effect1_foregroundBlur_116_900"/>
            </filter>
            <filter id="filter5_d_116_900" x="751.959" y="248.934" width="221.828" height="243.771" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="backgroundImageFix"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feOffset dy="40.7132"/>
              <feGaussianBlur stdDeviation="35.6241"/>
              <feComposite in2="hardAlpha" operator="out"/>
              <feColorMatrix type="matrix" values="0 0 0 0 0.529449 0 0 0 0 0.858333 0 0 0 0 0.110868 0 0 0 1 0"/>
              <feBlend mode="normal" in2="backgroundImageFix" result="effect1_dropShadow_116_900"/>
              <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_116_900" result="shape"/>
            </filter>
            <linearGradient id="paint0_linear_116_900" x1="-681.228" y1="-1201.44" x2="938.688" y2="394.902" gradientUnits="userSpaceOnUse">
              <stop offset="0.625" stopColor="#87DB1C"/>
              <stop offset="1" stopColor="white"/>
            </linearGradient>
            <linearGradient id="paint1_linear_116_900" x1="2413.56" y1="1864.1" x2="793.641" y2="267.762" gradientUnits="userSpaceOnUse">
              <stop offset="0.625" stopColor="#87DB1C"/>
              <stop offset="1" stopColor="white"/>
            </linearGradient>
            <linearGradient id="paint2_linear_116_900" x1="-664.441" y1="1876.55" x2="931.899" y2="256.636" gradientUnits="userSpaceOnUse">
              <stop offset="0.625" stopColor="#87DB1C"/>
              <stop offset="1" stopColor="white"/>
            </linearGradient>
            <linearGradient id="paint3_linear_116_900" x1="2401.1" y1="-1218.24" x2="804.761" y2="401.677" gradientUnits="userSpaceOnUse">
              <stop offset="0.625" stopColor="#87DB1C"/>
              <stop offset="1" stopColor="white"/>
            </linearGradient>
            <radialGradient id="paint4_radial_116_900" cx="0" cy="0" r="1" gradientTransform="matrix(1.70935e-06 77.5903 -67.1951 38.7951 862.873 327.628)" gradientUnits="userSpaceOnUse">
              <stop stopColor="#87DB1C"/>
              <stop offset="0.879808" stopColor="white"/>
            </radialGradient>
            <clipPath id="clip0_116_900">
              <rect width="1300" height="757" fill="white"/>
            </clipPath>
            <clipPath id="clip1_116_900">
              <rect width="3549.24" height="3549.24" fill="white" transform="translate(-1578.16 267.885) rotate(-45.42)"/>
            </clipPath>
          </defs>
        </svg>
      </div>

      <div className={`${styles.container} container`}>
        {/* Row 1: Vision Content */}
        <div className={styles.visionRow}>
          <div className={styles.content}>
            <h2 className={`${styles.label} reveal-fade-up`}>Our Vision</h2>
            <div className={`${styles.body} reveal-fade-up delay-100`}>
              <p className={styles.paragraph}>
                We believe design is not just how things look, but how they work. We build products that bridge the gap between technical complexity and intuitive human interaction.
              </p>
              <p className={styles.paragraph}>
                By focusing on clear principles, rigorous strategy, and user validation, we build platforms that solve immediate needs while scaling for the future.
              </p>
            </div>
          </div>
        </div>

        {/* Row 2: Contact Form (Integrated) */}
        <div className={styles.contactRow} id="contact">
          <div className={`${styles.contactHeader} reveal-fade-up`}>
            <h2 className={styles.contactHeading}>
              Tell Us What You're Dreaming / <span className={styles.highlight}>We'll Help Design It.</span>
            </h2>
          </div>
          <form onSubmit={handleSubmit} className={`${styles.form} reveal-fade-up delay-100`}>
            {/* Email Container with User Silhouette Icon */}
            <div className={styles.emailContainer}>
              <div className={styles.emailIcon}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className={styles.emailInput}
                id="contact-email"
              />
            </div>

            {/* Message Container (Solid White Block) */}
            <div className={styles.messageContainer}>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message..."
                required
                className={styles.messageInput}
                id="contact-message"
              />
            </div>

            {/* CTA Button Block */}
            <div className={styles.buttonWrapper}>
              <button type="submit" className={styles.submitBtn}>
                Let us know your Idea <span className={styles.arrow}>→</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
