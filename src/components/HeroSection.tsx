const HeroSection = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16 max-w-5xl mx-auto">
      
      <div className="max-w-xl">
        <h1 className="text-4xl font-bold mb-4">
          Hi, I am John,<br />
          Creative Technologist
        </h1>

        <p className="text-gray-600 mb-6">
          Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
          sint. Velit officia consequat duis enim velit mollit.
        </p>

        <button className="bg-red-500 text-white px-6 py-3 rounded hover:bg-red-600">
          Download Resume
        </button>
      </div>

      <div className="mt-10 md:mt-0">
        <img
          src="../../src/assets/Ellipse 1.png"
          alt="Profile"
          className="w-48 h-48 rounded-full object-cover"
        />
        
      </div>
 
    </section>
  );
};

export default HeroSection;
