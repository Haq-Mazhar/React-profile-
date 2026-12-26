import './Coursedetail.css'

const StudentCourseDetails = () => {

    return (
        <>
            <div className="course-card">
                <h2>Course Details</h2>
                <p><strong>Course:</strong> Modern Web and Mobile App Development</p>
                <p><strong>Institute:</strong> Saylani IT Training</p>
                <p><strong>Duration:</strong> 12 Months</p>
                <p><strong>Current Module:</strong> React JS</p>

                <ul class="course-list">
                    <li>JSX & Components</li>
                    <li>Props</li>
                    <li>useState</li>
                    <li>CSS Styling</li>
                </ul>

            </div>
        </>
    )
}

export default StudentCourseDetails