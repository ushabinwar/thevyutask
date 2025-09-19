import React, { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from 'gsap';
import LocomotiveScroll from "locomotive-scroll";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {

const scrollRef = useRef(null);

  useEffect(() => {
  const locoScroll = new LocomotiveScroll({
    el: scrollRef.current,
    smooth: true,
    lerp: 0.1,
    multiplier: 1,
  });

  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy(scrollRef.current, {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: scrollRef.current.style.transform ? "transform" : "fixed",
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.refresh();

  return () => {
    locoScroll.destroy();
    ScrollTrigger.removeEventListener("refresh", () => locoScroll.update());
  };
}, []);

useEffect(() => {
  gsap.to(".animate-div", {
    width: "100%",
    height:"150vh",
    duration: 1.5,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".animate-div",
      scroller: "[data-scroll-container]", // ✅ fix here
      start: "top 80%",
      end: "top 0%",
      scrub: 2,
    },
  });
  gsap.to(".animate-div2", {
    width: "100%",
   
    height:"150vh",
    duration: 1.5,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".animate-div2",
      scroller: "[data-scroll-container]", // ✅ fix here
      start: "top 80%",
      end: "top 0%",
      scrub: 2,
    },
  });
  gsap.to(".box-1, .box-3 , .box-4", {
    y:150,
    duration: 2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".animate-div",
      scroller: "[data-scroll-container]", // ✅ fix here
      start: "top 80%",
      end: "top 0%",
      scrub: 2,
    },
  });
  gsap.to(".box-2, .box-5", {
    y:300,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".animate-div",
      scroller: "[data-scroll-container]", // ✅ fix here
      start: "top 80%",
      end: "top 0%",
      scrub: 2,
    },
  });
  gsap.to(".text-animate h1", {
    y:-20,
    opacity:1,
    duration: 0.5,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".animate-div",
      scroller: "[data-scroll-container]", // ✅ fix here
      start: "top 40%",
      end: "top 30%",
      scrub: 2,
    },
  });
}, []);

// document.querySelector(".box-1").addEventListener("mouseenter",function(dets){
//   document.querySelector(".hidden-div").style.scale="1"

// })
// useEffect(() => {
//   const boxes = document.querySelectorAll(".box-1, .box-2, .box-3, .box-4, .box-5");
//   const hiddenDiv = document.querySelector(".hidden-div");

//   if (boxes.length && hiddenDiv) {
//     const handleMouseEnter = () => {
//       hiddenDiv.style.transform = "scale(1)";
//     };

//     const handleMouseLeave = () => {
//       hiddenDiv.style.transform = "scale(0)"
      
//     };

//     boxes.forEach((box) => {
//       box.addEventListener("mouseenter", handleMouseEnter);
//       box.addEventListener("mouseleave", handleMouseLeave);
//     });

//     // cleanup
//     return () => {
//       boxes.forEach((box) => {
//         box.removeEventListener("mouseenter", handleMouseEnter);
//         box.removeEventListener("mouseleave", handleMouseLeave);
//       });
//     };
//   }
// }, []);
// useEffect(() => {
//   const boxes = document.querySelectorAll(".box-1, .box-2, .box-3, .box-4, .box-5");

//   if (boxes.length) {
//     boxes.forEach((box) => {
//       const hiddenDiv = box.querySelector(".hidden-div"); // 👈 yaha fix

//       if (!hiddenDiv) return;

//       const handleMouseEnter = () => {
//         hiddenDiv.style.transform = "scale(1)";
//       };

//       const handleMouseLeave = () => {
//         hiddenDiv.style.transform = "scale(0)";
//       };

//       box.addEventListener("mouseenter", handleMouseEnter);
//       box.addEventListener("mouseleave", handleMouseLeave);

//       // cleanup per box
//       return () => {
//         box.removeEventListener("mouseenter", handleMouseEnter);
//         box.removeEventListener("mouseleave", handleMouseLeave);
//       };
//     });
//   }
// }, []);

const [cursor, setCursor] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setCursor({ x: e.clientX, y: e.clientY });
  };



  return (
    <main  ref={scrollRef} data-scroll-container className='relative '>
        {/* <div className='image-div h-screen sticky top-0 w-full bg-[url("https://365ayearof.cartier.com/images/compressedImages/landing-fullscreen_02-opt-1920.WEBP")] bg-cover bg-center '>

        </div> */}
        <div id="cursor" className='pointer-events-none font-[fancyRegular] border-1 absolute  border-white text-white  h-8 w-28 flex justify-center items-center'
         style={{ left: cursor.x, top: cursor.y }}>Read Article</div>
        <div className='video-div  h-[220vh] w-full'>
            <video className='h-full w-full object-cover' autoPlay loop muted>
                <source src="https://365ayearof.cartier.com/hero-carousel/4_Venice_Desktop%20test%20loop%208%20sec_3.mp4" type="video/mp4" />
            </video>
            <div className='h-full w-full bg-black/20 absolute  top-0 '
            onMouseMove={handleMouseMove}
            >
                <div className='mt-60 mx-30'>
                    <div className='flex  gap-7'>
                        <div className='h-40 w-28 bg-white'>
                            <video className='h-full w-full object-cover' autoPlay loop muted>
                                <source src="https://365ayearof.cartier.com/hero-carousel/4_Venice_Desktop%20test%20loop%208%20sec_3.mp4" type="video/mp4" />
                            </video>
                        </div>
                        <div className=' text-white '>
                          <h1 className='uppercase text-[14vh] font-[MyFont] leading-[14vh]'>All Linked <br /> BY Trinity</h1>
                        </div>
                    </div>

                    <div></div>

               </div>
                
            </div>
            
        </div>
        <div className='animate-div h-screen w-[80vw] mx-auto bg-white absolute top-[40%] left-1/2 -translate-x-1/2 p-10'>
            <div className='text-center absolute top-10 left-1/2 -translate-x-1/2'>
              <div className='text-animate '>
                <h1 className='font-[fancyRegular] text-[10px] opacity-0'>CHAPTER ONE</h1>
              </div>
              <div className='text-animate'>
                <h1 className='text-4xl font-[fancy] mt-16 mb-10 opacity-0'>3 is the MAGIC NUMBER</h1>
              </div>
            </div>
            <div className=' flex gap-2 mx-auto'>
                <div className='box-1 relative h-80 w-[17%]'
                onMouseEnter={(e) =>
                  e.currentTarget.querySelector(".hidden-div").classList.remove("scale-0")

  }
  onMouseLeave={(e) =>
    e.currentTarget.querySelector(".hidden-div").classList.add("scale-0")
  }>
                    <div className='  bg-red-500'>
                        <img
                           className="w-full h-[85%] fit-cover"
                            src="https://365ayearof.cartier.com/images/chapter-1/article-1/compressedImages/Article-Header-opt-300.WEBP" 
                        />
                        <div className='w-[90%] h-[76%] flex flex-col gap-15 absolute hidden-div top-2 left-2 scale-0  transform transition-transform duration-500  bg-white text-center px-3 py-7'>
                          <h1 className='font-[fancyRegular] text-2xl font-light leading-[4vh] capitalize'>cartier celebrates 100 years of trinity</h1>
                          <p className='text-[10px] '>To celebrate Trinity is to celebrate Cartier. Firstly, because this is where it all began</p>

                        </div>
                    </div>
                    <h6 className='uppercase font-poppins text-[10px] font-semibold text-gray-700 mt-2 leading-[14px]'>cartier celebrates 100 <br /> years of trinity</h6>
                </div>

                <div className='box-2 relative h-80 w-[17%]'
                onMouseEnter={(e) =>{
                  e.currentTarget.querySelector(".hidden-div").classList.remove("scale-0");
                  e.currentTarget.querySelector(".box-2").classList.add("h-100")
                   e.currentTarget.querySelector(".box-2").classList.add("w-30%")
                   

                }}
  onMouseLeave={(e) =>
    e.currentTarget.querySelector(".hidden-div").classList.add("scale-0")
  }>
                    <div className='  bg-red-500'>
                        <img
                           className="w-full h-[85%] fit-cover"
                            src="https://365ayearof.cartier.com/images/chapter-1/article-2/compressedImages/Article-Header-opt-300.WEBP" 
                        />
                        <div className='w-[90%] h-[76%] flex flex-col gap-15 hidden-div absolute top-2 left-2 scale-0 transform transition-transform duration-500 bg-white text-center px-3 py-7'>
                        <h1 className='font-[fancyRegular] text-2xl font-light leading-[4vh]'>Trinity : A Temporary Icon</h1>
                        <p className='text-[10px] mt-5'>To celebrate Trinity is to celebrate Cartier. Firstly, because this is where it all began</p>

                        </div>
                    </div>
                    <h6 className='uppercase font-poppins text-[10px] font-semibold text-gray-700 mt-2 leading-[14px]'>cartier celebrates 100 <br /> years of trinity</h6>
                </div>

                <div className='box-3 relative h-80 w-[28%]'
                 onMouseEnter={(e) =>
                  e.currentTarget.querySelector(".hidden-div").classList.remove("scale-0")

  }
  onMouseLeave={(e) =>
    e.currentTarget.querySelector(".hidden-div").classList.add("scale-0")
  }>
                    <div className='  bg-red-500'>
                        <img
                           className="w-full h-[85%] fit-cover"
                            src="https://365ayearof.cartier.com/images/chapter-1/article-3/compressedImages/Article-Header-opt-300.WEBP" 
                        />
                        <div className='w-[95%] h-[128%] hidden-div flex flex-col gap-15 absolute top-2 left-2 scale-0 transform transition-transform duration-500  bg-white text-center px-3 py-40'>
                        <h1 className='font-[fancyRegular] text-2xl font-light leading-[4vh]'>All Linked By Trinity</h1>
                        <p className='text-[10px] mt-5'>To celebrate Trinity is to celebrate Cartier. Firstly, because this is where it all began.</p>

                        </div>
                    </div>
                    <h6 className='uppercase font-poppins text-[10px] font-semibold text-gray-700 mt-2 leading-[14px]'>cartier celebrates 100 <br /> years of trinity</h6>
                </div>

                <div className='box-4 relative h-80 w-[17%]'
                 onMouseEnter={(e) =>
                  e.currentTarget.querySelector(".hidden-div").classList.remove("scale-0")

  }
  onMouseLeave={(e) =>
    e.currentTarget.querySelector(".hidden-div").classList.add("scale-0")
  }>
                    <div className='  bg-red-500'>
                        <img
                           className="w-full h-[85%] fit-cover"
                            src="https://365ayearof.cartier.com/images/chapter-1/article-4/compressedImages/Article-Header-opt-300.WEBP" 
                        />
                        <div className='w-[90%] h-[76%] absolute flex flex-col gap-15 hidden-div top-2 left-2 scale-0 transform transition-transform duration-500  bg-white text-center px-3 py-10'>
                        <h1 className='font-[fancyRegular] text-2xl font-light leading-[4vh]'>Trinity A Symbol Of Unitity</h1>
                        <p className='text-[10px] mt-5'>To celebrate Trinity is to celebrate Cartier. Firstly, because this is where it all began</p>

                        </div>
                    </div>
                    <h6 className='uppercase font-poppins text-[10px] font-semibold text-gray-700 mt-2 leading-[14px]'>cartier celebrates 100 <br /> years of trinity</h6>
                </div>

                <div className='box-5 relative h-80 w-[17%]'
                 onMouseEnter={(e) =>
                  e.currentTarget.querySelector(".hidden-div").classList.remove("scale-0")

  }
  onMouseLeave={(e) =>
    e.currentTarget.querySelector(".hidden-div").classList.add("scale-0")
  }>
                    <div className='  bg-red-500'>
                        <img
                           className="w-full h-[85%] fit-cover "
                            src="https://365ayearof.cartier.com/images/chapter-1/article-5/compressedImages/Article-Header-opt-300.WEBP" 
                        />
                        <div className='w-[90%] h-[76%] absolute flex flex-col gap-15 top-2 hidden-div left-2 scale-0 transform transition-transform duration-500 bg-white text-center px-3 py-10'>
                        <h1 className='font-[fancyRegular] text-2xl font-light leading-[4vh] '>Trinity 100 The Journey Of Trinity</h1>
                        <p className='text-[10px] mt-5'>To celebrate Trinity is to celebrate Cartier. Firstly, because this is where it all began</p>

                        </div>
                    </div>
                    <h6 className='uppercase font-poppins text-[10px] font-semibold text-gray-700 mt-2 leading-[14px]'>cartier celebrates 100 <br /> years of trinity</h6>
                </div>
            </div>

        </div>

        




     
         
        

       
    </main>
  )
}

export default Home