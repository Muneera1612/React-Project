import{Link}from 'react-router-dom';
import{Helmet}from 'react-helmet-async';
function NotFound(){
    return(
        <main className="container not-found">
            <Helmet>
                <title>Page not found | hotel finder</title>
                <meta name="robots" content="noindex"></meta>
            </Helmet>
            <h1>404</h1>
            <p>Sorry, we could not find the page you are looking for.</p>
            <Linl to="/" className="btn btn-primary">
            Go to hotels
            </Linl>
        </main>
    );
}
export default NotFound;