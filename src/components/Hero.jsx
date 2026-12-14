import { useRef, useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
// Background Image and Reel Video
import heroImage from '../assets/about/ChatGPT Image Jul 19, 2026, 10_40_11 PM.png';
import heroVideo from '../assets/hero video/durga-hero-new.mp4';
import { heroContent, socialLinks } from '../data/portfolioData';

const Hero = () => {
  const bgVideoRef = useRef(null);
  const [isPlayingReel, setIsPlayingReel] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out',
    });
    // Video doesn't need to autoplay in the background anymore since we have a static image
  }, []);

  const openReel = () => {
    setIsPlayingReel(true);
    if (bgVideoRef.current) {
      bgVideoRef.current.muted = false;
      bgVideoRef.current.currentTime = 0;
      bgVideoRef.current.play().catch(() => { });
    }
  };

  const closeReel = () => {
    setIsPlayingReel(false);
    if (bgVideoRef.current) {
      bgVideoRef.current.muted = true;
      bgVideoRef.current.pause();
    }
  };

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden bg-[#e6131a]">
      {/* Default Static Background Image */}
      <img
        src={heroImage}
        alt="Hero Background"
        className="absolute top-0 left-0 w-full h-full object-contain object-bottom z-0"
      />

      {/* Reel Video (Fades in and plays when Play Reel is clicked) */}
      <video
        ref={bgVideoRef}
        playsInline
        onEnded={closeReel}
        className={`absolute top-0 left-0 w-full h-full object-cover object-bottom transition-opacity duration-500 z-10 ${isPlayingReel ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Main Content (remains visible even when video is unmuted) */}
      <div className="absolute inset-0 z-10 transition-opacity duration-500 opacity-100">

        {/* Left Floating Social Bar for Large Screens */}
        <div className="hidden lg:flex flex-col gap-6 fixed left-6 top-1/2 -translate-y-1/2 z-50 mix-blend-difference">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-white transition-all duration-300 transform hover:scale-125"
            aria-label="GitHub"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
            </svg>
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-white transition-all duration-300 transform hover:scale-125"
            aria-label="LinkedIn"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
        </div>

        {/* Content Container */}
        <div className="absolute inset-0 z-20 px-6 pb-20 md:pb-[8%] md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row justify-end md:justify-between items-start md:items-end text-left w-full">

          {/* Left Side: Text and Buttons */}
          <div className="flex flex-col items-start text-left max-w-2xl w-full">
            {/* Mobile Inline Socials */}
            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="flex items-center gap-4 mb-4 lg:hidden"
            >
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white" aria-label="GitHub">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
              </a>
            </div>

            {/* Main Heading */}
            <h1
              data-aos="fade-up"
              className="text-white text-3xl md:text-5xl font-bold mb-4 tracking-tight drop-shadow-lg"
            >
              {heroContent.greeting}, <br />
              <span className="text-transparent [-webkit-text-stroke:1.5px_white] drop-shadow-sm">{heroContent.titleHighlight}</span>
            </h1>

            {/* Subheading */}
            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="text-white text-sm md:text-lg font-semibold mb-8 max-w-md drop-shadow-lg"
            >
              {heroContent.subtitle}
            </p>

            {/* Buttons */}
            <div
              data-aos="fade-up"
              data-aos-delay="400"
              className="flex flex-row flex-wrap items-center gap-3 w-full"
            >
              {/* Primary Button */}
              <a
                href={heroContent.ctaPrimary.href}
                className="px-4 py-2 md:px-6 md:py-2 text-xs md:text-base rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-md"
              >
                {heroContent.ctaPrimary.text}
              </a>

              {/* Secondary Button */}
              <a
                href={heroContent.ctaSecondary.href}
                className="px-4 py-2 md:px-6 md:py-2 text-xs md:text-base rounded-full bg-black/40 border border-white text-white font-semibold hover:bg-black/60 transition-all duration-300 backdrop-blur-md"
              >
                {heroContent.ctaSecondary.text}
              </a>

              {/* Resume Download Button */}
              <a
                href={heroContent.ctaResume.href}
                download="Durga_Full_Stack_Developer_Resume.pdf"
                className="px-4 py-2 md:px-6 md:py-2 text-xs md:text-base rounded-full bg-transparent border border-white/50 text-white font-semibold hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {heroContent.ctaResume.text}
              </a>
            </div>
          </div>

          {/* Right Side: Play/Pause Reel Button */}
          <div
            data-aos="zoom-in"
            data-aos-delay="600"
            className="mt-8 md:mt-0 flex flex-row md:flex-col items-center gap-2 md:gap-3 cursor-pointer group self-start md:self-auto"
            onClick={isPlayingReel ? closeReel : openReel}
          >
            <div className="w-12 h-12 md:w-20 md:h-20 rounded-full border border-white/30 bg-black/20 backdrop-blur-md flex justify-center items-center group-hover:scale-110 group-hover:bg-[#700215] transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_40px_rgba(112,2,21,0.6)]">
              {isPlayingReel ? (
                <svg className="w-5 h-5 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 md:w-8 md:h-8 text-white ml-0.5 md:ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </div>
            <span className="text-white text-[10px] md:text-xs font-bold tracking-widest uppercase opacity-70 group-hover:opacity-100 transition-opacity">
              {isPlayingReel ? 'Pause Reel' : 'Play Reel'}
            </span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          data-aos="fade-up"
          data-aos-delay="800"
          className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none"
        >
          <div className="animate-bounce">
            <svg
              className="w-6 h-6 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
