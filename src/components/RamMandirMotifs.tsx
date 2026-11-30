import React from 'react';

/**
 * Crisp Deepotsav Diya SVG icon with warm saffron-gold flame.
 */
export const DeepotsavDiya: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Sacred Flame */}
    <path
      d="M12 2.5C12 2.5 14.8 6.2 14.8 8.6C14.8 10.2 13.55 11.4 12 11.4C10.45 11.4 9.2 10.2 9.2 8.6C9.2 6.2 12 2.5 12 2.5Z"
      fill="#F58220"
    />
    <path
      d="M12 5C12 5 13.4 7.1 13.4 8.5C13.4 9.4 12.77 10.1 12 10.1C11.23 10.1 10.6 9.4 10.6 8.5C10.6 7.1 12 5 12 5Z"
      fill="#FDB813"
    />
    {/* Earthen Diya Bowl */}
    <path
      d="M4 13.5C4 13.5 6.5 19.5 12 19.5C17.5 19.5 20 13.5 20 13.5C17.2 14.7 14.6 15.2 12 15.2C9.4 15.2 6.8 14.7 4 13.5Z"
      fill="#C6A15B"
      stroke="#9E7833"
      strokeWidth="0.9"
    />
    <ellipse cx="12" cy="13.5" rx="7.8" ry="1.4" fill="#E6D29E" stroke="#9E7833" strokeWidth="0.7" />
  </svg>
);

/**
 * Ornate Nagara-style Ayodhya Ram Mandir Shikhar & Kalash divider
 * flanked by Deepotsav diyas and sandstone-gold lines.
 */
export const MandirShikharDivider: React.FC<{
  className?: string;
  dark?: boolean;
}> = ({ className = 'w-64 sm:w-80 mx-auto my-4', dark = false }) => {
  const strokeColor = dark ? '#E6D29E' : '#C6A15B';
  const accentColor = dark ? '#FDB813' : '#9E7833';

  return (
    <div className={`flex items-center justify-center gap-2.5 ${className}`} aria-hidden="true">
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-gold to-gold/70" />
      <DeepotsavDiya className="w-3.5 h-3.5 shrink-0 opacity-90" />
      {/* Mini Nagara Shikhar & Kalash */}
      <svg
        viewBox="0 0 48 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-9 h-7 shrink-0"
      >
        {/* Dhwaja (Flag) & Kalash */}
        <line x1="24" y1="2" x2="24" y2="9" stroke={accentColor} strokeWidth="1.2" />
        <path d="M24 2.5L31 4.5L24 6.5V2.5Z" fill="#F58220" />
        <circle cx="24" cy="9.5" r="1.6" fill={strokeColor} />
        {/* Amalaka & Main Shikhar */}
        <path
          d="M17 24C17.8 17 20.5 12 24 10.5C27.5 12 30.2 17 31 24H17Z"
          stroke={strokeColor}
          strokeWidth="1.3"
          fill={strokeColor}
          fillOpacity="0.14"
        />
        {/* Side Mandapa Domes */}
        <path
          d="M10 27C10.8 22.5 12.8 19.5 15.5 18.5C16.2 21 16.6 24 16.8 27H10Z"
          stroke={strokeColor}
          strokeWidth="1.1"
          fill={strokeColor}
          fillOpacity="0.1"
        />
        <path
          d="M38 27C37.2 22.5 35.2 19.5 32.5 18.5C31.8 21 31.4 24 31.2 27H38Z"
          stroke={strokeColor}
          strokeWidth="1.1"
          fill={strokeColor}
          fillOpacity="0.1"
        />
        {/* Temple Plinth / Jagati */}
        <line x1="6" y1="28.5" x2="42" y2="28.5" stroke={strokeColor} strokeWidth="1.4" strokeLinecap="round" />
        <line x1="9" y1="31.5" x2="39" y2="31.5" stroke={accentColor} strokeWidth="1" strokeLinecap="round" opacity="0.7" />
      </svg>
      <DeepotsavDiya className="w-3.5 h-3.5 shrink-0 opacity-90" />
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-gold to-gold/70" />
    </div>
  );
};

/**
 * Architectural Nagara-style Ayodhya Ram Mandir Silhouette Backdrop
 * Designed to sit gracefully at low opacity along section bottoms without obscuring content.
 */
export const MandirSilhouetteBackdrop: React.FC<{
  className?: string;
  strokeColor?: string;
  fillColor?: string;
}> = ({
  className = 'w-full max-w-4xl mx-auto opacity-[0.07]',
  strokeColor = '#C6A15B',
  fillColor = '#C6A15B',
}) => (
  <svg
    viewBox="0 0 800 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    preserveAspectRatio="xMidYMax meet"
    aria-hidden="true"
  >
    {/* Central Garbhagriha Shikhar & Bhagwa Dhwaja */}
    <line x1="400" y1="10" x2="400" y2="40" stroke={strokeColor} strokeWidth="2" />
    <path d="M400 12L426 20L400 28V12Z" fill="#F58220" fillOpacity="0.85" />
    <circle cx="400" cy="43" r="4.5" fill={fillColor} />
    <ellipse cx="400" cy="51" rx="11" ry="3.5" fill={fillColor} />
    {/* Tall Stepped Nagara Shikhar */}
    <path
      d="M352 162C358 106 376 66 400 54C424 66 442 106 448 162H352Z"
      fill={fillColor}
      fillOpacity="0.25"
      stroke={strokeColor}
      strokeWidth="1.8"
    />
    {/* Shikhar Vertical Ribbing */}
    <path d="M372 162C376 116 387 78 400 58" stroke={strokeColor} strokeWidth="1" opacity="0.7" />
    <path d="M428 162C424 116 413 78 400 58" stroke={strokeColor} strokeWidth="1" opacity="0.7" />
    <line x1="400" y1="54" x2="400" y2="162" stroke={strokeColor} strokeWidth="1" opacity="0.6" />

    {/* Inner Mandapa Shikhars (Left & Right) */}
    <path
      d="M282 162C289 124 307 96 326 88C340 100 349 128 352 162H282Z"
      fill={fillColor}
      fillOpacity="0.2"
      stroke={strokeColor}
      strokeWidth="1.5"
    />
    <circle cx="326" cy="83" r="3" fill={fillColor} />
    <path
      d="M518 162C511 124 493 96 474 88C460 100 451 128 448 162H518Z"
      fill={fillColor}
      fillOpacity="0.2"
      stroke={strokeColor}
      strokeWidth="1.5"
    />
    <circle cx="474" cy="83" r="3" fill={fillColor} />

    {/* Outer Rang Mandapa & Nritya Mandapa Domes */}
    <path
      d="M214 162C220 136 234 118 250 112C264 118 276 136 282 162H214Z"
      fill={fillColor}
      fillOpacity="0.16"
      stroke={strokeColor}
      strokeWidth="1.4"
    />
    <circle cx="250" cy="108" r="2.5" fill={fillColor} />
    <path
      d="M586 162C580 136 566 118 550 112C536 118 524 136 518 162H586Z"
      fill={fillColor}
      fillOpacity="0.16"
      stroke={strokeColor}
      strokeWidth="1.4"
    />
    <circle cx="550" cy="108" r="2.5" fill={fillColor} />

    {/* Side Entrance Pavilions */}
    <path
      d="M156 162C162 144 173 132 186 128C198 132 208 144 214 162H156Z"
      fill={fillColor}
      fillOpacity="0.12"
      stroke={strokeColor}
      strokeWidth="1.2"
    />
    <path
      d="M644 162C638 144 627 132 614 128C602 132 592 144 586 162H644Z"
      fill={fillColor}
      fillOpacity="0.12"
      stroke={strokeColor}
      strokeWidth="1.2"
    />

    {/* Carved Pillared Veranda & Arches */}
    <rect x="132" y="162" width="536" height="22" fill={fillColor} fillOpacity="0.15" stroke={strokeColor} strokeWidth="1.4" />
    {[160, 200, 240, 280, 320, 360, 400, 440, 480, 520, 560, 600, 640].map((x) => (
      <line key={x} x1={x} y1="162" x2={x} y2="184" stroke={strokeColor} strokeWidth="1.3" />
    ))}

    {/* Grand Jagati (Stepped Sandstone Plinth) */}
    <rect x="96" y="184" width="608" height="12" fill={fillColor} fillOpacity="0.22" stroke={strokeColor} strokeWidth="1.4" />
    <rect x="64" y="196" width="672" height="14" fill={fillColor} fillOpacity="0.28" stroke={strokeColor} strokeWidth="1.4" />
    <line x1="30" y1="212" x2="770" y2="212" stroke={strokeColor} strokeWidth="1.6" />
  </svg>
);
