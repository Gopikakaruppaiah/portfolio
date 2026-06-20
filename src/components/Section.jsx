import React from "react";

const Section = ({ id, name, title, className = "", children }) => {
  return (
    <section
      id={id || name}
      className={`py-20 px-6 md:px-12 ${className}`}
    >
      <div className="max-w-7xl mx-auto">
        {title && (
          <h2 className="text-4xl font-bold text-center mb-12 text-textMain">
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;