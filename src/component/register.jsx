import React from "react";

export default function RegisterPage() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Register Here</h5>
            </div>

            <div className="card-body">
              <form>
                <div className="mb-3">
                  <label htmlFor="exampleInputname1" className="form-label">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="exampleInputname1"
                    aria-describedby="nameHelp"
                  />
                  <div id="nameHelp" className="form-text"></div>
                </div>

                <div className="mb-3">
                  <label htmlFor="exampleInputnumber1" className="form-label">
                    Phone Number
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="exampleInputnumber1"
                    aria-describedby="numberHelp"
                  />
                  <div id="numberHelp" className="form-text"></div>
                </div>

                <div className="mb-3">
                  <label htmlFor="exampleInputEmail1" className="form-label">
                    Email address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="exampleInputEmail1"
                    aria-describedby="emailHelp" placeholder="Enter Your Email here"
                  />
                  <div id="emailHelp" className="form-text">
                    We'll never share your email with anyone else.
                  </div>
                </div>

                <div className="mb-3 form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="exampleCheck1" 
                  />
                  <label className="form-check-label" htmlFor="exampleCheck1">
                    Check me out
                  </label>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Submit
                </button>
              </form>
            </div>

            <div className="card-footer text-end">
              <button className="btn btn-danger">Close</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
