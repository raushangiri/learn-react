import React from "react";

function Appointment (){
    return(
        <div class="row flex-lg-row-reverse align-items-center g-4 py-5 mx-5">
      <h1 className=" display-6 fw-bold about-hr text-primary text-center">
        Book Your Online Appointment
      </h1>
      <div class="col-10 col-sm-8 col-lg-6">
        <img
          src="./Images/appointment.jpg"
          class="d-block mx-lg-auto img-fluid"
          alt="Bootstrap Themes"
          width="850"
          loading="lazy"
        />
      </div>
      <div class="col-lg-6 g-4 pb-5">
        <h3 class="fw-bold lh-1 mb-4 text-dark">We are hare to Help...!</h3>
        <p class="lead text-dark">
          Let us know how we can best serve you. You can simply Book Your Online Appointment by
          Mail, Instagram, Facebook, and Twitter as mentioned bellow:-
        </p>
        <div class="mb-3">
            <label for="exampleFormControlInput1" class="form-label">Full Name</label>
  <input type="Name" class="form-control" id="exampleFormControlInput1" />
  <label for="exampleFormControlInput1" class="form-label">Phone No.</label>
  <input type="number" class="form-control" id="exampleFormControlInput1" />
  <label for="exampleFormControlInput1" class="form-label my-2">Email address</label>
  <input type="email" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com" />
</div>
<div class="mb-3">
  <label for="exampleFormControlTextarea1" class="form-label">Describe the Problem</label>
  <textarea class="form-control" id="exampleFormControlTextarea1" rows="3"></textarea>
  <button type="button" class="btn btn-secondary my-3">Submit</button>
</div>
      </div>
      
    </div>
    )
}

export default Appointment;