import './Studentprofile.css'
import profilePhoto from './assets/prof.jpg'
const StudentProfile = () => {
  return (
  <>
    <div className="profile-card">
        
        <div className="profile-header">
            <img src={profilePhoto} alt="" className="profile-photo"  />
            
            <div className="profile-header-info">
                <h2>Mazhar Ul Haque</h2>
                <p style={{ margin: "0 0 6px 0", color: "#cbd5e1", fontSize: "14px" }}>
                    Roll No:  45607
                </p>
                <span className="status-badge">Enrolled</span>
            </div>
        </div>

    
        <div className="profile-section">

            <h3>Personal Information</h3>

            <div className="profile-grid">
                <div className="profile-item">
                    <b>Date of Birth</b>
                    <p>1 Jan 2006</p>
                </div>

                <div className="profile-item">
                    <b>Gender</b>
                    <p>Male</p>
                </div>

                <div className="profile-item">
                    <b>Nationality</b>
                    <p>Pakistani</p>
                </div>

                <div className="profile-item">
                    <b>CNIC / B-Form</b>
                    <p>67896-7896574-8</p>
                </div>
            </div>
        </div>

 
        <div className="profile-section">

          <h3>Contact Information</h3>

          <div className="profile-grid">

                <div className="profile-item">
                    <b>Student Email</b>
                    <p>mazharulhaque@gmail.com</p>
                </div>

                <div className="profile-item">
                    <b>Mobile Number</b>
                    <p>0370-8975453</p>
                </div>

                <div className="profile-item">
                    <b>Current Residential Address</b>
                    <p>Kacha Qila Hyderabad Sindh Pakistan</p>
                </div>

                <div className="profile-item">
                    <b>Permanent Address</b>
                    <p>Kacha Qila Hyderabad Sindh Pakistan</p>
                </div>
            </div>
        </div>

       
        <div className="profile-section">

          <h3>Academic Information</h3>

            <div className="profile-grid">

                <div className="profile-item">
                    <b>Academic Session / Year</b>
                    <p>2026-27</p>
                </div>

                <div className="profile-item">
                    <b>Program / Course</b>
                    <p>Modern Web and Mobile App Development</p>
                </div>

                <div className="profile-item">
                    <b>Admission Date</b>
                    <p>16 May 2026</p>
                </div>

                <div className="profile-item">
                    <b>Enrollment Status</b>
                    <p>Enrolled</p>
                </div>
            </div>
        </div>
      </div>
    </>
  )
}

export default StudentProfile


