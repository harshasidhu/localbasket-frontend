import {Link} from 'react-router-dom';
import '../../pages/client/Home.css';

function Footer(){
    return(
        <div className="bg-light mt-5 text-dark">
            <div className="container">
                <div className="row">
                    <div className="col-md-6 p-3">
                        <img width="90px" height="90px" src="/grocerystoreicon.jpeg" alt='logo'/>
                        <p className="mt-3">Fresh, organic, and locally sourced – we bring the best fruits, veggies, dairy, and 
                            groceries straight to your doorstep.<br/> -Quality you can trust, every day!</p>
                            <p className="mt-3">© 2026 <strong><span style={{color:"rgb(255, 106, 0)"}}>Harsha</span></strong>. Fresh & Organic. All rights reserved.</p>
                    </div>
                    
                    <div className="col-md-3 p-3">
                        <h4>Quick Links</h4>
                        <ul className='list-unstyled mt-3'>
                            <li className='mb-2'><Link className='text-decoration-none text-dark' to="/">Home</Link></li>
                            <li className="mb-2"><Link className='text-decoration-none text-dark' to="/products">Products</Link></li>
                            <li className="mb-2"><Link className='text-decoration-none text-dark ' to="/login">Login</Link></li>
                            <li className="mb-2"><Link className='text-decoration-none text-dark' to="/cart">Cart</Link></li>
                        </ul>
                    </div>
                    <div className="col-md-3 p-3">
                        <h4>Contact Us</h4>
                        <ul className='list-unstyled mt-3'>
                            <li className='mb-2'>
                                <a className='text-decoration-none text-dark' href="https://www.instagram.com/_itzz_ram_22/#" target="_blank" rel="noreferrer">Instagram</a>
                            </li>
                            <li className='mb-2'>
                                <a className='text-decoration-none text-dark' href="https://www.linkedin.com/in/harsha-vardhan27/" target="_blank" rel="noreferrer">LinkedIn</a>
                            </li>
                            <li className='mb-2'>
                                <a className='text-decoration-none text-dark' href="https://github.com/harshasidhu" target="_blank" rel="noreferrer">gitHub</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Footer;
