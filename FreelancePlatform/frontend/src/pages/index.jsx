
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ChatbotModal from '../components/common/ChatbotModal'; // Import the ChatbotModal

function HomePage() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [initialChatbotPrompt, setInitialChatbotPrompt] = useState('');

  const openChatbotWithPrompt = (prompt) => {
    setInitialChatbotPrompt(prompt);
    setIsChatbotOpen(true);
  };

  const handleCloseChatbot = () => {
    setIsChatbotOpen(false);
    setInitialChatbotPrompt(''); // Clear prompt on close
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#111518] text-white overflow-x-hidden">
      {/* Header/Navbar */}
      <header className="bg-[#111518] p-4 md:px-8 flex items-center justify-between shadow-lg z-10">
        <h2 className="text-white text-2xl font-bold leading-tight tracking-[-0.015em]">Freelance<span className="text-indigo-400">Hub</span></h2>
        <nav className="hidden md:flex space-x-6">
          <Link to="/" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors duration-200">Home</Link>
          <Link to="/features" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors duration-200">Features</Link>
          <Link to="/services" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors duration-200">Services</Link>
          <Link to="/contact" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors duration-200">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          {/* AI Chatbot Button in Navbar */}
          <button
            onClick={() => openChatbotWithPrompt("Hello! How can I help you with FreelanceHub today?")}
            className="bg-purple-600 text-white px-4 py-2 rounded-full font-bold text-sm hover:bg-purple-700 transition-all duration-300 ease-in-out shadow-md flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
              <path d="M216,40H40A16,16,0,0,0,24,56V176a16,16,0,0,0,16,16H88v32a8,8,0,0,0,13.66,5.66L152,192h64a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM208,176H145.34L104,217.34V184H40V56H208Z"></path>
            </svg>
            AI Chat
          </button>
          <Link to="/login" className="bg-indigo-600 text-white px-5 py-2 rounded-full font-bold text-base hover:bg-indigo-700 transition-all duration-300 ease-in-out shadow-md hidden md:block">
            Find Work
          </Link>
        </div>
        {/* Mobile menu button (for future implementation) */}
        <button className="md:hidden flex items-center justify-center h-12 w-12 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" width="28px" height="28px" fill="currentColor" viewBox="0 0 256 256">
            <path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"></path>
          </svg>
        </button>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section
          className="relative flex min-h-[500px] md:min-h-[600px] flex-col justify-end px-4 pb-12 md:px-10 md:pb-20 bg-cover bg-center bg-no-repeat rounded-b-xl shadow-xl mx-auto mt-0"
          style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCyCPiCDlzHtl0gCF8pKVmzVH6UarUp2gefLAIwIRKDPWyzfxW5BfbtOQzlC1MIbqi_Vb1ExfHIQtTYP3phK_CS4fDKt_yRnzyEf0zQFRpFlqF5n9Q_Y39bykzUobPXCPjmf8PPr3SeI5-nF4JWYzqo39e5I-XpYEOLk7-bMNXVgRhbPGo5-RfffEmpOVhWxg6dqF3szVwsfFS1ESlbwsXcxifj2xh95IqyZbdrIyS4JwnlLnu3Y3WPg1oc6lqTsODYO1C302CmeM4")' }}
        >
          <div className="max-w-4xl mx-auto text-center md:text-left">
            <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-up">
              Your Gateway to <span className="text-yellow-300">Freelance Success</span>
            </h1>
            <p className="text-gray-200 text-lg md:text-xl mb-8 max-w-2xl mx-auto md:mx-0 opacity-90 animate-fade-in-up delay-100">
              Connect with top talent and exciting projects. Streamline your freelance journey from discovery to delivery.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 animate-fade-in-up delay-200">
              <Link to="/find-jobs" className="bg-indigo-600 text-white px-7 py-3 rounded-full font-bold text-lg hover:bg-indigo-700 transition-all duration-300 ease-in-out shadow-lg transform hover:scale-105">
                Find Work
              </Link>
              <Link to="/contact" className="border-2 border-white text-white px-7 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-indigo-700 transition-all duration-300 ease-in-out shadow-lg transform hover:scale-105">
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        {/* Our Services Section - Added onClick */}
        <section
          id="services"
          className="px-4 py-16 md:px-10 md:py-24 bg-[#111518] cursor-pointer"
          onClick={() => openChatbotWithPrompt("Tell me more about your services.")}
        >
          <div className="max-w-6xl mx-auto flex flex-col gap-12">
            <div className="text-center md:text-left">
              <h2 className="text-white text-4xl md:text-5xl font-extrabold leading-tight mb-4">Our Services</h2>
              <p className="text-gray-300 text-lg max-w-3xl mx-auto md:mx-0">We offer a comprehensive suite of services to help you succeed in the digital landscape.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Service Card: Design */}
              <div className="flex flex-col gap-4 rounded-xl border border-[#3b4854] bg-[#1b2127] p-6 transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-md">
                <div className="text-indigo-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32px" height="32px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"></path>
                  </svg>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-white text-xl font-bold leading-tight">Design</h3>
                  <p className="text-[#9cabba] text-base font-normal leading-normal">We create visually stunning and user-friendly designs that captivate your audience.</p>
                </div>
              </div>
              {/* Service Card: Development */}
              <div className="flex flex-col gap-4 rounded-xl border border-[#3b4854] bg-[#1b2127] p-6 transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-md">
                <div className="text-indigo-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32px" height="32px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"></path>
                  </svg>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-white text-xl font-bold leading-tight">Development</h3>
                  <p className="text-[#9cabba] text-base font-normal leading-normal">We build robust and scalable applications using the latest technologies.</p>
                </div>
              </div>
              {/* Service Card: Strategy */}
              <div className="flex flex-col gap-4 rounded-xl border border-[#3b4854] bg-[#1b2127] p-6 transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-md">
                <div className="text-indigo-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32px" height="32px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M216,40H136V24a8,8,0,0,0-16,0V40H40A16,16,0,0,0,24,56V176a16,16,0,0,0,16,16H79.36L57.75,219a8,8,0,0,0,12.5,10l29.59-37h56.32l29.59,37a8,8,0,1,0,12.5-10l-21.61-27H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,136H40V56H216V176Z"></path>
                  </svg>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-white text-xl font-bold leading-tight">Strategy</h3>
                  <p className="text-[#9cabba] text-base font-normal leading-normal">We develop tailored strategies to help you achieve your business goals.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Expertise Section - Added onClick */}
        <section
          id="expertise"
          className="px-4 py-16 md:px-10 md:py-24 bg-[#111518] cursor-pointer"
          onClick={() => openChatbotWithPrompt("What kind of expertise do you offer?")}
        >
          <div className="max-w-6xl mx-auto flex flex-col gap-12">
            <div className="text-center md:text-left">
              <h2 className="text-white text-4xl md:text-5xl font-extrabold leading-tight mb-4">Our Expertise</h2>
              <p className="text-gray-300 text-lg max-w-3xl mx-auto md:mx-0">
                We specialize in a variety of digital solutions to meet your specific needs. With our extensive network, there's no limit to the type or amount of work we can handle.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Expertise Card: Web Development */}
              <div className="flex flex-col gap-4 pb-4 bg-[#1b2127] rounded-xl shadow-md transform hover:scale-105 transition-transform duration-300 ease-in-out">
                <div
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-t-xl"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBJNGVIcZQp5heqXb0FcOM3CvVbXcFTesgX3QgxgPrCl7o-nUkC676c3Nc-0RZ_CjWqE92A0a-DFX1aSEywfL7DvA0tevEZPHDR3Hz1e-MsNMRw9g-YzU9ENkvjBimHHtrsOahG1uKbo8x6bl1lphhK5bPkntMeDg5kbstr5CstBm0I5nB2oGH-pQuQJ76QhJYa28Paw")' }}
                ></div>
                <div className="px-4 flex flex-col gap-2">
                  <h3 className="text-white text-xl font-bold leading-tight">Web Development</h3>
                  <p className="text-[#9cabba] text-base font-normal leading-normal">
                    We design and develop responsive websites that are optimized for all devices, using technologies like React, Angular, and Vue.js, with a focus on performance and SEO.
                  </p>
                </div>
              </div>
              {/* Expertise Card: Mobile App Development */}
              <div className="flex flex-col gap-4 pb-4 bg-[#1b2127] rounded-xl shadow-md transform hover:scale-105 transition-transform duration-300 ease-in-out">
                <div
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-t-xl"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDcol7Vb3ffJJFR5deK-SRlGfdYUWA2hsmqAjIsmDRxS_oJ6le8aiQPh-fPf_ScXRzLsJwjlAEDmNANfW48Ye6-6YUx2x3Vht4ijXqSXH9V9CPoY_6hotoIQ-uuN7wmwLqgEO2f23OB8TsmktBpVvpjmfHsonea-3Rs-Ae1BzY4r4LxJbDcKljXMmzKfHfVnzWXU7cHHige_v75r1L8fMJAZ3VqyeH0rsczuoEJ1rV6FxkDFWJ7AzUiQBTUYuoiiuQtASkukE2Agfs")' }}
                ></div>
                <div className="px-4 flex flex-col gap-2">
                  <h3 className="text-white text-xl font-bold leading-tight">Mobile App Development</h3>
                  <p className="text-[#9cabba] text-sm font-normal leading-normal">
                    We create native and cross-platform mobile apps that deliver exceptional user experiences, utilizing Swift, Kotlin, React Native, and Flutter to build high-quality applications.
                  </p>
                </div>
              </div>
              {/* Expertise Card: Branding */}
              <div className="flex flex-col gap-4 pb-4 bg-[#1b2127] rounded-xl shadow-md transform hover:scale-105 transition-transform duration-300 ease-in-out">
                <div
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-t-xl"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAaXXi7QWFr4N9tPjDl1kGtNgsaeyUEWuVO-ksPPjPG1lUWLotV8EIQioi3W44vePsK5JkXHUODG2obTAz2ZzRBKaZ776lbWO5qjgr4FGG2waxwo2z84wf6CZTtUnOtOyYwM-I_v4v98LGQ2JSSyiZ4HByG975YVG3huEvKGbxjwadIlbDLAFIc9ZvyHOfHMAb3GNRHwPfQy8zCsnTzj11Gkm66Rrgml38qoMbNer2Casxnx43HpUy3cz85KMMgjkzJntsJfxco5FU")' }}
                ></div>
                <div className="px-4 flex flex-col gap-2">
                  <h3 className="text-white text-xl font-bold leading-tight">Branding</h3>
                  <p className="text-[#9cabba] text-sm font-normal leading-normal">We help you build a strong brand identity that resonates with your target audience.</p>
                </div>
              </div>
              {/* Expertise Card: Data Analysis */}
              <div className="flex flex-col gap-4 pb-4 bg-[#1b2127] rounded-xl shadow-md transform hover:scale-105 transition-transform duration-300 ease-in-out">
                <div
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-t-xl"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBm7uiBOrKR9l2s4LRLOWanjJfQZqI9l08yKuG0KtuIzEKoR3mehTj4h_3MlZSBm_rR90wfdQoyfJQLZTJ-kJjXxO28gxD6fiGcHpZrSnng4ir4nbvHLF272bxKj_4xwAL-Et8-eJB6c8crhNSMDeFSc8mCNq8JWBfZ_vefzojWPIQt63hzxXjnbtEW3ZOM13F-4ZVgLER_5X5HDNzWrFWhEyFK1XKODpmgXGKcWqzocDRabqbusXWzQnoNnMlVSKzlkzAEPHt6Ch8")' }}
                ></div>
                <div className="px-4 flex flex-col gap-2">
                  <h3 className="text-white text-xl font-bold leading-tight">Data Analysis</h3>
                  <p className="text-[#9cabba] text-sm font-normal leading-normal">We analyze complex datasets to provide actionable insights and drive data-informed decisions.</p>
                </div>
              </div>
              {/* Expertise Card: AI Model Building */}
              <div className="flex flex-col gap-4 pb-4 bg-[#1b2127] rounded-xl shadow-md transform hover:scale-105 transition-transform duration-300 ease-in-out">
                <div
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-t-xl"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCCpE3__Q2H4HFEqYGNY11lv5ZTxM7SFdFarm9Yr227pYSr6r8ulmC3ulJb6hIKt1p9Xmr1IPr-8554PcEr9oahKASrcAI_MJWqlb4HJQ1jp9tfwi_SXJNSJKx1nafbHHXcLi6zcEs-klbN1yaXzBGVZH_cSeQY9Pj8GclE1-DfpL3FOm8u6S-5Amw4oSEQ9KXJgRuBEinNffwYCgro_2FBXwOOQpXYJeZ7A23VjARwSMwa5BTdXi61EMv0pXQwzXQ79nN263e7hMs");' }}
                ></div>
                <div className="px-4 flex flex-col gap-2">
                  <h3 className="text-white text-xl font-bold leading-tight">AI Model Building</h3>
                  <p className="text-[#9cabba] text-sm font-normal leading-normal">We develop and deploy custom AI models to automate tasks and enhance business processes.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="px-4 py-16 md:px-10 md:py-24 bg-[#111518]">
          <div className="max-w-6xl mx-auto flex flex-col gap-12">
            <div className="text-center md:text-left">
              <h2 className="text-white text-4xl md:text-5xl font-extrabold leading-tight mb-4">Features</h2>
              <p className="text-gray-300 text-lg max-w-3xl mx-auto md:mx-0">
                Explore our platform's features designed to enhance collaboration and productivity for both clients and freelancers.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Feature Card: For Clients */}
              <div className="flex flex-col gap-4 rounded-xl border border-[#3b4854] bg-[#1b2127] p-6 transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-md">
                <div className="text-indigo-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32px" height="32px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"></path>
                  </svg>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-white text-xl font-bold leading-tight">For Clients</h3>
                  <p className="text-[#9cabba] text-base font-normal leading-normal">
                    Connect with top-tier freelancers, manage projects seamlessly, and ensure timely payments with our intuitive platform.
                  </p>
                </div>
              </div>
              {/* Feature Card: For Freelancers */}
              <div className="flex flex-col gap-4 rounded-xl border border-[#3b4854] bg-[#1b2127] p-6 transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-md">
                <div className="text-indigo-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32px" height="32px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z"></path>
                  </svg>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-white text-xl font-bold leading-tight">For Freelancers</h3>
                  <p className="text-[#9cabba] text-base font-normal leading-normal">
                    Showcase your skills, find exciting projects, and get paid securely and on time with our freelancer-focused tools.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 py-16 md:px-10 md:py-24 bg-[#111518] text-center">
          <div className="max-w-4xl mx-auto flex flex-col gap-8">
            <h2 className="text-white text-4xl md:text-5xl font-extrabold leading-tight">
              Ready to Elevate Your Digital Presence?
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">Let's discuss your project and how we can help you achieve your goals.</p>
            <div className="flex justify-center">
              <Link to="/contact" className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-700 transition-all duration-300 ease-in-out shadow-lg transform hover:scale-105">
                Get Started
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#111518] px-5 py-10 text-center border-t border-[#3b4854]">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            <Link to="/about" className="text-[#9cabba] text-base font-normal leading-normal hover:text-indigo-400 transition-colors duration-200">About Us</Link>
            <Link to="/services" className="text-[#9cabba] text-base font-normal leading-normal hover:text-indigo-400 transition-colors duration-200">Services</Link>
            <Link to="/portfolio" className="text-[#9cabba] text-base font-normal leading-normal hover:text-indigo-400 transition-colors duration-200">Portfolio</Link>
            <Link to="/contact" className="text-[#9cabba] text-base font-normal leading-normal hover:text-indigo-400 transition-colors duration-200">Contact</Link>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-[#9cabba] hover:text-indigo-400 transition-colors duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="28px" height="28px" fill="currentColor" viewBox="0 0 256 256">
                <path d="M247.39,68.94A8,8,0,0,0,240,64H209.57A48.66,48.66,0,0,0,168.1,40a46.91,46.91,0,0,0-33.75,13.7A47.9,47.9,0,0,0,120,88v6.09C79.74,83.47,46.81,50.72,46.46,50.37a8,8,0,0,0-13.65,4.92c-4.31,47.79,9.57,79.77,22,98.18a110.93,110.93,0,0,0,21.88,24.2c-15.23,17.53-39.21,26.74-39.47,26.84a8,8,0,0,0-3.85,11.93c.75,1.12,3.75,5.05,11.08,8.72C53.51,229.7,65.48,232,80,232c70.67,0,129.72-54.42,135.75-124.44l29.91-29.9A8,8,0,0,0,247.39,68.94Zm-45,29.41a8,8,0,0,0-2.32,5.14C196,166.58,143.28,216,80,216c-10.56,0-18-1.4-23.22-3.08,11.51-6.25,27.56-17,37.88-32.48A8,8,0,0,0,92,169.08c-.47-.27-43.91-26.34-44-96,16,13,45.25,33.17,78.67,38.79A8,8,0,0,0,136,104V88a32,32,0,0,1,9.6-22.92A30.94,30.94,0,0,1,167.9,56c12.66.16,24.49,7.88,29.44,19.21A8,8,0,0,0,204.67,80h16Z"></path>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-[#9cabba] hover:text-indigo-400 transition-colors duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="28px" height="28px" fill="currentColor" viewBox="0 0 256 256">
                <path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z"></path>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[#9cabba] hover:text-indigo-400 transition-colors duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="28px" height="28px" fill="currentColor" viewBox="0 0 256 256">
                <path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32.05,32.05,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"></path>
              </svg>
            </a>
          </div>
          <p className="text-[#9cabba] text-base font-normal leading-normal">© 2024 Freelancers. All rights reserved.</p>
        </div>
      </footer>
      {/* Chatbot Modal */}
      <ChatbotModal isOpen={isChatbotOpen} onClose={handleCloseChatbot} initialMessage={initialChatbotPrompt} />
    </div>
  );
}

export default HomePage;
