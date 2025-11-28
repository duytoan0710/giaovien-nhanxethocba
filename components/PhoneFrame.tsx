import React from 'react';

interface PhoneFrameProps {
  children: React.ReactNode;
}

const PhoneFrame: React.FC<PhoneFrameProps> = ({ children }) => {
  return (
    <div className="relative">
      {/* Side buttons for realism */}
      <div className="absolute right-[-4px] top-[140px] h-24 w-1 rounded-r-md bg-slate-300"></div>
      <div className="absolute left-[-4px] top-[190px] h-14 w-1 rounded-l-md bg-slate-300"></div>
      <div className="absolute left-[-4px] top-[260px] h-14 w-1 rounded-l-md bg-slate-300"></div>

      {/* Main frame with a premium, metallic look and softer shadow */}
      <div className="relative mx-auto h-[852px] w-[393px] rounded-[3.5rem] bg-gradient-to-b from-slate-200 via-gray-50 to-slate-200 p-2.5 shadow-xl shadow-black/30">
        <div className="relative h-full w-full rounded-[3rem] overflow-hidden bg-black">
          {/* The screen content */}
          <div className="h-full w-full overflow-y-auto hide-scrollbar bg-gradient-to-br from-sky-50 to-violet-100">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneFrame;