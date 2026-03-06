const Managment = () => {
    return (
        <section className="managment-section text-center text-white d-flex align-items-center py-5">
            <div className="container">
                <div className="play-wrapper mb-3">
                    <div className="play-circle">
                        <i className="ri-play-fill"></i>
                    </div>
                </div>
                <p className="text-teal fw-semibold mb-2">Need Some Help?</p>
                <h2 className="display-5 fw-bold mb-3">Payroll Management</h2>
                <p className="mx-auto mb-4">
                    Our power of choice is untrammelled and when nothing prevents our able
                    to do what we like best every pleasure is to be welcomed and occur that
                    pleasures have to be repudiated.
                </p>
                <div className="d-flex justify-content-center align-items-center gap-4 flex-wrap">
                    <a href="#" className="btn btn-teal rounded-pill px-4 py-2">
                        CONTACT US →
                    </a>
                    <div className="d-flex align-items-center gap-2">
                        <div className="contact-icon">
                            <i className="ri-customer-service-2-line"></i>
                        </div>
                        <div className="text-start">
                            <small className="d-block">Contact Us Soon</small>
                            <span>creote@support.com & 16599349993</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Managment;