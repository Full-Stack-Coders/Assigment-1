const works = [
  {
    title: "Designing Dashboards",
    year: "2020",
    tag: "Dashboard",
    image: "../../src/assets/Rectangle 30.png",
  },
  {
    title: "Vibrant Portraits of 2020",
    year: "2018",
    tag: "Illustration",
    image: "../../src/assets/Rectangle 32.png",
  },
  {
    title: "36 Days of Malayalam type",
    year: "2018",
    tag: "Typography",
    image: "../../src/assets/Rectangle 34.png",
  },
];

const FeaturedWorks = () => {
  return (
    <section className="max-w-5xl mx-auto px-8 py-12">
      <h2 className="font-semibold mb-6">Featured works</h2>

      <div className="space-y-8">
        {works.map((work, index) => (
          <div key={index} className="flex flex-col md:flex-row gap-6 shadow p-4 rounded">
            <img
              src={work.image}
              alt={work.title}
              className="w-full md:w-64 rounded"
            />

            <div>
              <h3 className="text-xl font-bold">{work.title}</h3>

              <div className="flex items-center gap-4 my-2">
                <span className="bg-gray-900 text-white px-2 rounded text-sm">
                  {work.year}
                </span>
                <span className="text-gray-500">{work.tag}</span>
              </div>

              <p className="text-gray-600">
                Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedWorks;
