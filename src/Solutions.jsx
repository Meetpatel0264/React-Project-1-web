const data = [
    {
        img: "./img/service-image-2.png",
        title: "Employee Relations",
        desc: "Indignation sed dislike men who are beguiled and demoralized.",
    },
    {
        img: "./img/service-image-3.png",
        title: "Compliance Audits",
        desc: "Prevents our being able too what get like best every pleasure.",
    },
    {
        img: "./img/service-image-5.jpg",
        title: "Health Care Benefits",
        desc: "Workplace conflict can become a costly and time-consuming process.",
    },
];

const Expertise = () => {
    return (
        <section className="py-5 bg-light">
            <div className="container">
                <div className="text-center mb-5">
                    <span className="text-teal main-title fw-semibold">Effective Solutions</span>
                    <h2 className="fw-bold mt-2">Key Areas of Expertise</h2>
                    <p className="text-muted mx-auto">
                        Our power of choice is untrammelled and when nothing prevents
                        being able to do what we like best every pleasure.
                    </p>
                </div>
                <div className="row g-4">
                    {data.map((item) => (
                        <div className="col-md-6 col-lg-4">
                            <div className="card border-0 shadow-sm h-100 text-center">
                                <img src={item.img} className="card-img-top" alt={item.title} />
                                <div className="card-body pt-4">
                                    <h5 className="fw-bold">{item.title}</h5>
                                    <p className="text-muted">{item.desc}</p>
                                    <a href="#" className="btn btn-teal rounded-pill px-4">
                                        READ MORE →
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Expertise;
