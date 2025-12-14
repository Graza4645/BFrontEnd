
import "./EmployeeDetails.css";
import "react-datepicker/dist/react-datepicker.css";



const EmployeeDetails = () => {

const headerStyle = {
  backgroundColor: "#676767ff", // change color here
  color: "#ffffff",
  fontWeight: "600",
  padding: "6px 8px",
  border: "1px solid #d1d5db",
  whiteSpace: "nowrap"
};

  return (
    <>
         <div className="searchcontainer" >
          <input type="input" placeholder="Search..." style={{margin: "3px 0px 3px 3px" , borderRadius : "4px", border : "1px solid #d1d5db"}}></input>
         </div>
    
          <table className="enquiry-table">
            <thead>
              <tr>
                <th style={headerStyle}>Sl No</th>
                <th style={headerStyle}>Employee Id / Code</th>
                <th style={headerStyle}>Full Name</th>
                <th style={headerStyle}>Nationality</th>
                <th style={headerStyle}>Gender</th>
                <th style={headerStyle}>Date of Birth</th>
                <th style={headerStyle}>Facility</th>
                <th style={headerStyle}>Department</th>
                <th style={headerStyle}>Designation</th>
                <th style={headerStyle}>Specialty</th>
                <th style={headerStyle}>License Authority</th>
                <th style={headerStyle}>Employment Type</th>
                <th style={headerStyle}>Joining Date</th>
                <th style={headerStyle}>Status</th>
              </tr>
            </thead>
            <tbody>
             
                <tr>
                  <td>1</td>
                  <td>EMP-1023</td>
                  <td>Dr. Ayesha Khan</td>
                  <td>Indian</td>
                  <td>Female</td>
                  <td>14-Aug-1990</td>
                  <td>Bangalore Central Hospital</td>
                  <td>Cardiology</td>
                  <td>Senior Consultant</td>
                  <td>Cardiologist</td>
                  <td>Karnataka Medical Council</td>
                  <td>Full Time</td>
                  <td>01-Apr-2022</td>
                  <td style={{color:"green", fontWeight: "700"}}>Active</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>EMP-1023</td>
                  <td>Dr. Ayesha Khan</td>
                  <td>Indian</td>
                  <td>Female</td>
                  <td>14-Aug-1990</td>
                  <td>Bangalore Central Hospital</td>
                  <td>Cardiology</td>
                  <td>Senior Consultant</td>
                  <td>Cardiologist</td>
                  <td>Karnataka Medical Council</td>
                  <td>Full Time</td>
                  <td>01-Apr-2022</td>
                  <td style={{color:"green", fontWeight: "700"}}>Active</td>
                </tr>

            </tbody>
          </table>
    </>
  );
};

export default EmployeeDetails;  
