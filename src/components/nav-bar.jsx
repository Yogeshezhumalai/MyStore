import{Link} from 'react-router-dom';
import'./nav-bar.css';
function Navbar(){
    return(
        <nav className="navbar">
            <h2>electrons</h2>
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/products">Products</Link>
                <Link to="/contact">Contect us</Link>

            </div>
        </nav>
        
    )
}
export default Navbar