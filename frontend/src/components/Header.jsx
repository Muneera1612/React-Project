import{Link,NavLink}from 'react-router-dom';
function Header(){
    return(
        <header className="site-header">
            <div className="container site-header__inner">
                <Link to="/" className="logo">
                Hotel<span>Finder</span>
                </Link>
                 <nav aria-label='Main navigation' className="main-nav">
                    <NavLink to="/" end>
                        Hotels
                    </NavLink>
                    <NavLink to="/hotels/new" className="btn btn-primary">
                        + Add Hotel
                    </NavLink>
                 </nav>
            </div>
        </header>
    );
}
export default Header;