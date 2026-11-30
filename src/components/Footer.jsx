import Link from '../router/Link'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h2>Contact Us</h2>
          <p>+20 0000 565</p>
          <p><a href="mailto:Demomail@gmail.com">Demomail@gmail.com</a></p>
          <p className="footer-address">700, Green Lane, Cairo,<br />Egypt</p>
        </div>

        <div>
          <h2>Pet Food</h2>
          <ul>
            <li><Link to="/food/dog">Dog food</Link></li>
            <li><Link to="/food/cat">Cat food</Link></li>
            <li><Link to="/food">All products</Link></li>
            <li><Link to="/cart">My cart</Link></li>
          </ul>
        </div>

        <div>
          <h2>Quick Links</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>

      <p className="footer-copy">Developed by &copy; Rawan Atef</p>
    </footer>
  )
}
