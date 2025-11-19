import { Link } from "react-router-dom";




const Navbar = () => {
  return (
    <>
    
      <nav class="navbar navbar-expand-lg navbar-light bg-dark px-4">

          <a class="navbar-brand" id="icare" href="/">iCare</a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle text-light" href="/" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Menu
            </a>
            <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
              <li> <Link to="/Services" className="nav-link text-dark dropdown-item" aria-current="page">Services</Link></li>
              <li><Link to="/Appointment" className="nav-link text-dark dropdown-item" aria-current="page">Appointment</Link></li>
              <li><hr class="dropdown-divider" /></li>
              <li><Link to="/Doctors" className="nav-link text-dark dropdown-item" aria-current="page">Best Doctors</Link></li>
            </ul>
          </li>
          
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item">
                {/* <a class="nav-link active text-light" aria-current="page" href="">About US</a> */}
                <Link to="/about" className="nav-link active text-light" aria-current="page">About US</Link>

              </li>
              <li class="nav-item">
                <Link to="/contact" className="nav-link active text-light" aria-current="page">Contac US</Link>
              </li>
            </ul>
            <form class="d-flex">
              <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
              <button class="btn btn-outline-success me-4" type="submit">Search</button>
              {/* <Link to="/register" class="btn btn-outline-primary me-2" data-bs-toggle="modal" data-bs-target="#registerModal">Register</Link> */}
              <Link to="/register" className="btn btn-outline-primary me-2">
  Register
</Link>
             <Link to="/login" className="btn btn-outline-primary me-2">
  Login
</Link>
            </form>
          </div>
        </nav>
        
    </>
  )
}

export default Navbar