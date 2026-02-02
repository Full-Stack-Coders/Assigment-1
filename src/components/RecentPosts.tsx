const RecentPosts = () => {
  return (
    <section className="bg-blue-50 py-10 h-80">
      <div className="max-w-5xl mx-auto px-8">
        
        <div className="flex justify-between mb-6">
          <h2 className="font-semibold">Recent posts</h2>
          <a href="#" className="text-blue-500 text-sm">View all</a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: "Making a design system from scratch",
              date: "12 Feb 2020 | Design, Pattern",
            },
            {
              title: "Creating pixel perfect icons in Figma",
              date: "12 Feb 2020 | Figma, Icon Design",
            },
          ].map((post, index) => (
            <div key={index} className="bg-white p-6 rounded items-center  h-50 shadow">
              <h3 className="font-bold mb-2">{post.title}</h3>
              <p className="text-sm text-gray-500 mb-2">{post.date}</p>
              <p className="text-gray-600 text-sm">
                Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default RecentPosts;
