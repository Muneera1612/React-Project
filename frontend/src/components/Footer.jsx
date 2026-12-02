function Footer(){
    return(
        <footer className="dite-footer">
            <div className="container">
                &copy;{new Date().getFullYear()} Hotel Finder.Built with React,Redux,Node.js and PostgreSQL.
            </div>
        </footer>
    );
}
export default Footer;