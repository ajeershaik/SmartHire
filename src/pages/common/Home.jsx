import MainLayout from "../../layouts/MainLayout";

function Home() {
  return (
    <MainLayout>

      {/* Hero Section */}
      <section className="text-center py-5">
        <h1 className="display-4 fw-bold">
          Welcome to SmartHire
        </h1>

        <p className="lead mt-3">
          AI Powered Recruitment Platform
        </p>

        <div className="mt-4">
          <button className="btn btn-primary btn-lg me-3">
            Find Jobs
          </button>

          <button className="btn btn-outline-dark btn-lg">
            Hire Talent
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="container py-5">

        <h2 className="text-center mb-5">
          Features
        </h2>

        <div className="row">

          <div className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <h4>AI Resume Screening</h4>
                <p>
                  Automatically analyze resumes and shortlist the best candidates.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <h4>Online Assessments</h4>
                <p>
                  Conduct MCQ and coding assessments directly on the platform.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <h4>Smart Job Matching</h4>
                <p>
                  Match candidates to jobs using skills and experience.
                </p>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* How It Works */}
      <section className="bg-light py-5">

        <div className="container">

          <h2 className="text-center mb-5">
            How It Works
          </h2>

          <div className="row text-center">

            <div className="col-md-3">
              <h4>1</h4>
              <p>Register</p>
            </div>

            <div className="col-md-3">
              <h4>2</h4>
              <p>Complete Profile</p>
            </div>

            <div className="col-md-3">
              <h4>3</h4>
              <p>Apply for Jobs</p>
            </div>

            <div className="col-md-3">
              <h4>4</h4>
              <p>Get Hired</p>
            </div>

          </div>

        </div>

      </section>

    </MainLayout>
  );
}

export default Home;