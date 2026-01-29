import React from "react";

const SectionWrapper = ({
  children,
  id = "",
  isFullScreen = false,
}) => {
  return (
    <section
      id={id}
      className={`relative w-full ${
        isFullScreen
          ? "min-h-screen flex justify-center items-center"
          : "py-24"
      }`}
    >
      <div className="relative z-10 w-full px-6">
        {children}
      </div>
    </section>
  );
};

export default SectionWrapper;
