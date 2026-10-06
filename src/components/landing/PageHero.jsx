import AnimatedHeroTitle from './AnimatedHeroTitle';

/** Shared hero typography — keep every page hero on the same tokens. */
export const HERO_TITLE_SIZE = 'clamp(48px, 12vw, 180px)';
export const HERO_TITLE_CLASS = '!tracking-[-1.4px] my-auto';
export const HERO_SUBTITLE_CLASS =
  'text-[24px] sm:text-[28px] lg:!text-[35px] leading-[1.2] font-[500] tracking-[-1px] text-white/90 text-left';
export const HERO_SUBTITLE_CONTAINER = 'max-w-xl lg:max-w-2xl';
export const HERO_SUBTITLE_STYLE = {
  fontFamily: 'Switzer, sans-serif',
  fontWeight: 500,
  letterSpacing: '-1px',
  verticalAlign: 'middle',
};

/**
 * Landing hero — content paints immediately (no GSAP on critical path).
 * Soft CSS motion only for the accent dot / footer float.
 */
const PageHero = ({
  title,
  subtitle,
  align = 'left',
  layout = 'stack',
  titleSize = HERO_TITLE_SIZE,
  showDot = false,
  spread = false,
  fullWidthTitle = false,
  animateFooter = true,
  fitViewport = true,
  className = '',
  titleClassName = '',
  subtitleClassName = '',
  subtitleContainerClassName = HERO_SUBTITLE_CONTAINER,
  subtitleStyle = {},
  children,
}) => {
  const isCenter = align === 'center';
  const isSplit = layout === 'split';

  const subtitleEl = subtitle && (
    <p
      className={subtitleClassName || HERO_SUBTITLE_CLASS}
      style={{ ...HERO_SUBTITLE_STYLE, ...subtitleStyle }}
    >
      {subtitle}
    </p>
  );

  const dotEl = showDot && (
    <div
      className={`w-3 h-3 bg-white mc-hero-dot ${isCenter ? 'mx-auto' : ''}`}
      style={{ boxShadow: '0 0 10px 2px rgba(255, 255, 255, 0.3)' }}
    />
  );

  return (
    <section
      className={`relative overflow-visible ${spread ? 'flex flex-col flex-1' : ''} ${className}`}
    >
      <div
        className={`w-full max-w-[1400px] mr-auto relative z-10 ${
          isCenter ? 'flex flex-col items-center text-center mx-auto' : ''
        } ${spread ? 'flex flex-col flex-1 h-full justify-between' : ''}`}
      >
        <AnimatedHeroTitle
          text={title}
          size={titleSize}
          fitViewport={fitViewport}
          className={`${
            isSplit ? (spread ? 'mb-0' : 'mb-12 md:mb-16') : ''
          } ${fullWidthTitle ? 'max-w-full' : ''} ${HERO_TITLE_CLASS} ${titleClassName}`}
        />

        {isSplit ? (
          <div
            className={`w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-12 ${
              spread ? 'mt-auto pt-10 md:pt-16' : 'mt-8 md:mt-12'
            }`}
          >
            <div className={`flex flex-col gap-6 text-left ${subtitleContainerClassName}`}>
              {dotEl}
              {subtitleEl}
            </div>
            {children && (
              <div
                className={`w-full md:w-auto md:max-w-[480px] lg:max-w-[520px] ${
                  animateFooter ? 'mc-hero-float' : ''
                }`}
              >
                {children}
              </div>
            )}
          </div>
        ) : (
          <>
            {showDot && !isSplit && (
              <div className={isCenter ? 'mt-8 md:mt-10' : 'mt-8'}>{dotEl}</div>
            )}
            {subtitleEl}
            {children && (
              <div
                className={`w-full ${isCenter
                    ? 'flex justify-center mt-12 md:mt-16 lg:mt-20'
                    : 'mt-8 md:mt-12'
                  } ${animateFooter ? 'mc-hero-float' : ''}`}
              >
                {children}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default PageHero;
