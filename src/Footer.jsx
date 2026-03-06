const Footer = () => {
    return (
        <footer className="footer-section text-white py-5">
            <div className="container">
                <div className="row gy-4">
                    <div className="col-lg-4 col-md-6">
                        <img src="./img/logo.png" alt="logo" width="140" className="mb-3" />
                        <p className="text-light">
                            The great explorer of the truth, the master-builder of human
                            happiness no one rejects dislikes avoids pleasure itself because
                            it is pleasure but because know who do not those how to pursue.
                        </p>
                        <div className="d-flex align-items-center gap-3 mt-4">
                            <img src="./img/authour-image.png" alt="help" width="80" className="rounded-circle" />
                            <div>
                                <small className="text-teal">NEED HELP?</small>
                                <h6 className="mb-0">Free Consultation</h6>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-6">
                        <h5 className="mb-3">Informations</h5>
                        <ul className="list-unstyled footer-links">
                            <li><a href="#">Services</a></li>
                            <li><a href="#">Infrastructure</a></li>
                            <li><a href="#">Client Support</a></li>
                            <li><a href="#">Privacy policy</a></li>
                            <li><a href="#">Terms of use</a></li>
                            <li><a href="#">Sitemap</a></li>
                            <li><a href="#">Careers</a></li>
                        </ul>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <h5 className="mb-3">Recent Posts</h5>
                        <div className="d-flex gap-3 mb-3 align-items-center">
                            <img src="./img/blog-image-9.jpg" alt="" width="80" height="80" className="rounded-circle" />
                            <div>
                                <a href="#" className="footer-post-title">
                                    Why Should Business Payroll Outsourcing?
                                </a>
                                <small className="d-block">October 8, 2026</small>
                            </div>
                        </div>
                        <div className="d-flex gap-3 mb-3 align-items-center">
                            <img src="./img/blog-image-8.jpg" alt="" width="80" height="80" className="rounded-circle" />
                            <div>
                                <a href="#" className="footer-post-title">
                                    Most Employees Support Measures
                                </a>
                                <small className="d-block">October 8, 2026</small>
                            </div>
                        </div>
                        <div className="d-flex gap-3 align-items-center">
                            <img src="./img/blog-image-7.jpg" alt="" width="80" height="80" className="rounded-circle" />
                            <div>
                                <a href="#" className="footer-post-title">
                                    How to Handle Employee
                                </a>
                                <small className="d-block">October 8, 2026</small>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <h5 className="mb-3">Subscribe Us Today</h5>
                        <p className="text-light">
                            Subscribe Us & Recive Our Offers and Updates i Your Inbox Directly.
                        </p>
                        <div className="input-group mb-2">
                            <input
                                type="email"
                                className="form-control footer-input"
                                placeholder="Your Email Address"
                            />
                            <button className="btn btn-teal">SUBMIT</button>
                        </div>
                        <p className="">
                            * We do not share your email id
                        </p>
                        <div className="d-flex gap-3 mt-4">
                            <i className="ri-facebook-fill social-icon"></i>
                            <i className="ri-twitter-fill social-icon"></i>
                            <i className="ri-whatsapp-fill social-icon"></i>
                            <i className="ri-instagram-line social-icon"></i>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
