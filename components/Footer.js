import SocialLinks from "./SocialLinks";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer" id="footer">
            <div className="container">
                <div className="footer-inner">
                    <p className="footer-text">
                        &copy; {year} Krishna Chigurupati. All rights reserved.
                    </p>
                    <div className="footer-links">
                        <SocialLinks />
                    </div>
                </div>
            </div>
        </footer>
    );
}
