export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__left">
        <span>OPENINTEL</span>
        <span>v1.0.0</span>
      </div>
      <div className="footer__links">
        <a className="footer__link" href="#">Docs</a>
        <a className="footer__link" href="#">Status</a>
        <a className="footer__link" href="#">GitHub</a>
        <a className="footer__link" href="#">Discord</a>
        <a className="footer__link" href="#">X</a>
      </div>
      <button className="footer__discord">
        Join the Community
      </button>
    </footer>
  );
}
