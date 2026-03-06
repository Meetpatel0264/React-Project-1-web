const Header = () => {
    return (
        <header className="header-bg border-bottom">
            <div className="container">
                <nav className="navbar navbar-expand-lg py-3">
                    <a className="navbar-brand" href="#">
                        <img src="./img/logo.png" alt="logo" width="120" className="img-fluid" />
                    </a>
                    <button className="navbar-toggler bg-white" type="button">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarContent">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-4 fw-semibold">
                            <li className="nav-item">
                                <a className="text-white text-decoration-none" href="#">HOME</a>
                            </li>
                            <li className="nav-item">
                                <a className="text-white text-decoration-none" href="#">PAGES</a>
                            </li>
                            <li className="nav-item">
                                <a className="text-white text-decoration-none" href="#">ELEMENTS</a>
                            </li>
                            <li className="nav-item">
                                <a className="text-white text-decoration-none" href="#">BLOG</a>
                            </li>
                            <li className="nav-item">
                                <a className="text-white text-decoration-none" href="#">PROJECTS</a>
                            </li>
                            <li className="nav-item">
                                <a className="text-white text-decoration-none" href="#">SHOP</a>
                            </li>
                        </ul>
                        <div className="d-flex align-items-center gap-3 fs-5">
                            <i className="ri-search-line text-white"></i>
                            <i className="ri-grid-fill text-white"></i>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;
