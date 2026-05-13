import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <p className="footer-about-label">About</p>
        <p className="footer-names">first name of group members</p>
      </div>

      <div className="footer-bottom">
        <p>
          &copy;2026 Design by Amaka & Ifeoma A. Built by GroupName. All rights
          reserved
        </p>
        <p className="footer-brand">TSAcademy</p>
      </div>
    </footer>
  );
}

export default Footer;
