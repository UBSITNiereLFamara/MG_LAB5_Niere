function Services() {
  return (
    <div className="container mt-4 text-center">
      <h1>Student Services</h1>

      <div className="row mt-4">

        <div className="col-md-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Enrollment</h5>
              <p className="card-text">Get help with course enrollment.</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Library</h5>
              <p className="card-text">Access university library resources.</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Tech Support</h5>
              <p className="card-text">IT support for student systems.</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Records</h5>
              <p className="card-text">Request student records easily.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Services;