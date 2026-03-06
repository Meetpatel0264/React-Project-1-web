const blogData = [
    {
        img: "./img/blog-image-11.jpg",
        category: "COACHING",
        title: "Workplace problems in your business?",
    },
    {
        img: "./img/blog-image-3.jpg",
        category: "EMPLOYEE RELATIONS",
        title: "Workforce Challenges & Opportunities",
    },
    {
        img: "./img/blog-image-9.jpg",
        category: "COACHING",
        title: "Why Should Business Payroll Outsourcing?",
    },
];

const Insight = () => {
    return (
        <section className="py-5 bg-in">
            <div className="container">
                <div className="text-center mb-5">
                    <span className="text-teal main-title fw-semibold text-center">Find Out Our</span>
                    <h2 className="fw-bold mt-2">
                        Insight & Intelligence
                    </h2>
                </div>
                <div className="row g-4">
                    {blogData.map((item) => (
                        <div className="col-lg-4 col-md-6">
                            <div className="blog-card w-100" style={{ backgroundImage: `url(${item.img})` }} >
                                <div className="blog-overlay">
                                    <span className="blog-cat">{item.category}</span>
                                    <h5 className="blog-title">{item.title}</h5>
                                </div>
                                <div className="date-badge">
                                    <span>OCT</span>
                                    <span>08</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Insight;
