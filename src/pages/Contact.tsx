function Contact() {
  return (
    <div className="container mt-4 text-center">
      <h1>Contact Us</h1>

      <div className="table-responsive mt-4">
        <table className="table table-bordered table-striped w-50 mx-auto">
          <thead className="table-dark">
            <tr>
              <th>Department</th>
              <th>Contact Details</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Email</td>
              <td>20245744@ubaguio.edu</td>
            </tr>
            <tr>
              <td>Phone</td>
              <td>+63 946 640 2650</td>
            </tr>
            <tr>
              <td>Office</td>
              <td>IT Department Building</td>
            </tr>
            <tr>
              <td>Office Hours</td>
              <td>Monday - Friday, 8:00 AM - 5:00 PM</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Contact;