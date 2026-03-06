const caseData = [
    {
        img: "./img/project-1-img.jpg",
        title: "Complex Dismissal for a Small Company",
        desc: "Coaching",
    },
    {
        img: "./img/project-2-img.jpg",
        title: "Essential Steps to Writing Job Description",
        desc: "Human-Resources",
    },
    {
        img: "./img/project-3-img.jpg",
        title: "Company Values & The Relationship",
        desc: "Leadership",
    },
    {
        img: "./img/project-4-img.jpg",
        title: "Time HR Prepares Plastic Contract Manufacturer",
        desc: "Pre-Sale",
    },
    {
        img: "./img/project-5-img.jpg",
        title: "Shared Time Human Resources Management",
        desc: "Recruiting",
    },
    {
        img: "./img/project-6-img.jpg",
        title: "Six Essential Steps To Writing Successful Job",
        desc: "Values",
    },
];

const Studies = () => {
    return (
        <section className="py-5 bg-light">
            <div className="container">
                <div className="text-center mb-4">
                    <span className="text-teal main-title fw-semibold text-center">Incredibly</span>
                    <h2 className="fw-bold mt-2">Effective Case Studies</h2>
                </div>
                <div className="row g-4">
                    {caseData.map((item) => (
                        <div className="col-lg-4 col-md-6">
                            <div className="case-card">
                                <div className="case-img">
                                    <img src={item.img} alt="" className="img-fluid"/>
                                </div>
                                <div className="case-content bg-white p-3 shadow-sm rounded-3">
                                    <h6 className="fw-semibold mb-2">{item.title}</h6>
                                    <span className="badge bg-light text-teal">{item.desc}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Studies;
