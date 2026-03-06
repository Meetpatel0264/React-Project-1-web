const Hero = () => {
    return (
        <section className="hero-bg d-flex align-items-center py-md-5">
            <div className="container">
                <div className="row align-items-center gy-4">
                    <div className="col-lg-6">
                        <div className="hero-img p-2">
                            <img src="./img/hero.jpg" alt="hero" className="img-fluid rounded-4 img-border" />
                        </div>
                    </div>
                    <div className="col-lg-6 text-white">
                        <h1 className="display-4 fw-bold mb-3">
                            Hands On
                            Professional
                            Touch
                        </h1>
                        <p className="mb-4 text-light">
                            On the other hand, we denounce with righteous indignation and
                            dislike men who are so beguiled.
                        </p>
                        <div className="d-flex align-items-center gap-3">
                            <a href="#" className="btn btn-teal px-4 py-2 rounded-pill">
                                READ MORE
                            </a>
                            <button className="play-btn">
                                <i className="ri-play-fill"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
