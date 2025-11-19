import React from "react";

function About() {
  return (
    <div class="row flex-lg-row-reverse align-items-center g-4 py-5 mx-5">
      <h1 className=" display-6 fw-bold about-hr text-primary text-center">About us</h1>
      <div class="col-10 col-sm-8 col-lg-6">
        <img
          src="./Images/aboutuseye.jpg"
          class="d-block mx-lg-auto img-fluid"
          alt="Bootstrap Themes"
          width="550"
          height="400"
          loading="lazy"
        />
      </div>
      <div class="col-lg-6 g-2">
        <h3 class="fw-bold lh-1 mb-3 text-dark">
          Our Mission
        </h3>
        <p class="lead text-dark">
          Quickly design and customize responsive mobile-first sites with
          Bootstrap, the world’s most popular front-end open source toolkit,
          featuring Sass variables and mixins, responsive grid system, extensive
          prebuilt components, and powerful JavaScript plugins.
        </p>
      </div>

      <div class="col-lg-6 g-5">
        <h3 class="fw-bold lh-1 mb-3">
          Our Story
        </h3>
        <p class="lead text-dark">
          Quickly design and customize responsive mobile-first sites with
          Bootstrap, the world’s most popular front-end open source toolkit,
          featuring Sass variables and mixins, responsive grid system, extensive
          prebuilt components, and powerful JavaScript plugins.
        </p>
      </div>
      <div class="col-10 col-sm-8 col-lg-6 g-5">
        <img
          src="./Images/aboutuseye1.jpg"
          class="d-block mx-lg-auto img-fluid"
          alt="Bootstrap Themes"
          width="450"
          height="300"
          loading="lazy"
        />
      </div>
    </div>
  );
}

export default About;
