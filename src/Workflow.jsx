const Workdata = [
    {
        icon: "./img/fun-1.png",
        number: 356,
        title: "Cases Done",
        desc: "It is a long establish fact that a reader distracted"
    },
    {
        icon: "./img/fun-2.png",
        number: 100,
        title: "Satisfied clients",
        desc: "It is a long establish fact that a reader distracted"
    },
    {
        icon: "./img/fun-3.png",
        number: 82,
        title: "Awards Wins",
        desc: "It is a long establish fact that a reader distracted"
    },
    {
        icon: "./img/fun-1.png",
        number: 101,
        title: "Team Members",
        desc: "It is a long establish fact that a reader distracted"
    },
];
const Workflow = () => {
    return (
        <section className='work-bg py-5'>
            <div className="container">
                <div className="row">
                    <span className='text-teal main-title fw-semibold text-center'>Some Fun Facts</span>
                    <h2 className='text-center mb-4'>Structured Our Workflow</h2>
                    {Workdata.map((item) => (
                        <div className="col-12 col-md-6 col-lg-3 g-2">
                            <div className="cart bg-white p-2">
                                <div className="dotted-border p-3">
                                    <div className="d-flex align-items-center gap-3">
                                        <img className="img-fluid" src={item.icon} alt={item.title} />
                                        <h3 className="fs-1 text-info">{item.number}+</h3>
                                    </div>
                                    <div>
                                        <h2 className="work-title fs-5 mt-3">{item.title}</h2>
                                        <p className="work-desc">{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Workflow