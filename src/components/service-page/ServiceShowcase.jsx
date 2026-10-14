import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { createImageMorph } from '../../lib/imageMorph';

const ServiceShowcase = ({ previewImageRef, imageSrc, imageAlt = 'Showcase' }) => {
  const sectionRef = useRef(null);
  const targetImageContainerRef = useRef(null);
  const [morphComplete, setMorphComplete] = useState(false);

  useEffect(() => {
    if (!previewImageRef?.current || !targetImageContainerRef.current || !sectionRef.current || !imageSrc) return;

    const heroImg = previewImageRef.current;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 640px)', () => {
      setMorphComplete(false);
      heroImg.style.opacity = '1';

      return createImageMorph({
        heroImg,
        targetEl: targetImageContainerRef.current,
        triggerEl: sectionRef.current,
        cloneClass: 'service-morph-clone',
        src: imageSrc,
        alt: imageAlt,
        start: 'top 95%',
        end: 'top 25%',
        scrub: 0.3,
        startRadius: 15,
        endRadius: 24,
        onCompleteChange: setMorphComplete,
      });
    });

    // Mobile: no morph, no second image — hero card image is the only one
    mm.add('(max-width: 639px)', () => {
      setMorphComplete(false);
      heroImg.style.opacity = '1';
      document.querySelectorAll('.service-morph-clone').forEach((el) => el.remove());
      return () => {};
    });

    return () => {
      mm.revert();
      heroImg.style.opacity = '1';
    };
  }, [previewImageRef, imageSrc, imageAlt]);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 w-full hidden sm:flex items-center justify-center bg-[#030712] py-8 md:py-12 lg:py-16 overflow-x-hidden"
    >
      {/* Width-constrained only — full image shows, no aspect/height crop */}
      <div
        ref={targetImageContainerRef}
        className="relative w-[90%] max-w-[1400px] mx-auto overflow-hidden rounded-[20px] lg:rounded-[24px] bg-[#0A0D14]"
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          className="block w-full h-auto"
          style={{ opacity: morphComplete ? 1 : 0 }}
          draggable={false}
        />
      </div>
    </section>
  );
};

export default ServiceShowcase;
