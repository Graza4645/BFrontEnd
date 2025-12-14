// import { useState } from "react";
// import "./EmployeeForm.css";

// function EmployeeForm() {
//   const [formData, setFormData] = useState({
//     employeeId: "",
//     fullName: "",
//     nationality: "",
//     gender: "",
//     dob: "",
//     facility: "",
//     department: "",
//     designation: "",
//     specialty: "",
//     licenseAuthority: "",
//     employmentType: "",
//     joiningDate: "",
//     status: "Active",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Employee Data:", formData);
//   };

//   return (
//     <div className="form-container">
//       <h2 className="form-title">Employee Details</h2>

//       <form className="form-grid" onSubmit={handleSubmit}>
//         <div className="form-group">
//           <label>Employee ID / Code</label>
//           <input
//             type="text"
//             name="employeeId"
//             placeholder="Enter Employee ID"
//             value={formData.employeeId}
//             onChange={handleChange}
//           />
//         </div>

//         <div className="form-group">
//           <label>Full Name</label>
//           <input
//             type="text"
//             name="fullName"
//             placeholder="Enter Full Name"
//             value={formData.fullName}
//             onChange={handleChange}
//           />
//         </div>

//         <div className="form-group">
//           <label>Nationality</label>
//           <input
//             type="text"
//             name="nationality"
//             placeholder="Enter Nationality"
//             value={formData.nationality}
//             onChange={handleChange}
//           />
//         </div>

//         <div className="form-group">
//           <label>Gender</label>
//           <select name="gender" value={formData.gender} onChange={handleChange}>
//             <option value="">Select Gender</option>
//             <option>Male</option>
//             <option>Female</option>
//             <option>Other</option>
//           </select>
//         </div>

//         <div className="form-group">
//           <label>Date of Birth</label>
//           <input
//             type="date"
//             name="dob"
//             value={formData.dob}
//             onChange={handleChange}
//           />
//         </div>

//         <div className="form-group">
//           <label>Facility</label>
//           <input
//             type="text"
//             name="facility"
//             placeholder="Enter Facility"
//             value={formData.facility}
//             onChange={handleChange}
//           />
//         </div>

//         <div className="form-group">
//           <label>Department</label>
//           <input
//             type="text"
//             name="department"
//             placeholder="Enter Department"
//             value={formData.department}
//             onChange={handleChange}
//           />
//         </div>

//         <div className="form-group">
//           <label>Designation</label>
//           <input
//             type="text"
//             name="designation"
//             placeholder="Enter Designation"
//             value={formData.designation}
//             onChange={handleChange}
//           />
//         </div>

//         <div className="form-group">
//           <label>
//             Specialty <span className="mandatory">*</span>
//           </label>
//           <input
//             type="text"
//             name="specialty"
//             placeholder="Mandatory for Clinicians"
//             value={formData.specialty}
//             onChange={handleChange}
//           />
//         </div>

//         <div className="form-group">
//           <label>License Authority</label>
//           <input
//             type="text"
//             name="licenseAuthority"
//             placeholder="Enter License Authority"
//             value={formData.licenseAuthority}
//             onChange={handleChange}
//           />
//         </div>

//         <div className="form-group">
//           <label>Employment Type</label>
//           <select
//             name="employmentType"
//             value={formData.employmentType}
//             onChange={handleChange}
//           >
//             <option value="">Select Employment Type</option>
//             <option>Permanent</option>
//             <option>Contract</option>
//             <option>Consultant</option>
//             <option>Intern</option>
//           </select>
//         </div>

//         <div className="form-group">
//           <label>Joining Date</label>
//           <input
//             type="date"
//             name="joiningDate"
//             value={formData.joiningDate}
//             onChange={handleChange}
//           />
//         </div>

//         <div className="form-group">
//           <label>Status</label>
//           <select name="status" value={formData.status} onChange={handleChange}>
//             <option>Active</option>
//             <option>Inactive</option>
//           </select>
//         </div>

//         <div className="form-actions">
//           <button className="btn-primary" type="submit">
//             Save
//           </button>
//           <button className="btn-secondary" type="reset">
//             Reset
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

// export default EmployeeForm;




import { useState } from "react";
import "./EmployeeForm.css";

function EmployeeForm() {
  const [formData, setFormData] = useState({
    employeeId: "",
    fullName: "",
    nationality: "",
    gender: "",
    dob: "",
    facility: "",
    department: "",
    designation: "",
    specialty: "",
    licenseAuthority: "",
    employmentType: "",
    joiningDate: "",
    status: "Active",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Employee Data:", formData);
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Add New Employee Details</h2>

      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Employee ID / Code</label>
          <input name="employeeId" value={formData.employeeId} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Full Name</label>
          <input name="fullName" value={formData.fullName} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Nationality</label>
          <input name="nationality" value={formData.nationality} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Date of Birth</label>
          <input type="date" name="dob" value={formData.dob} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Facility</label>
          <input name="facility" value={formData.facility} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Department</label>
          <input name="department" value={formData.department} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Designation</label>
          <input name="designation" value={formData.designation} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>
            Specialty <span className="mandatory">*</span>
          </label>
          <input name="specialty" value={formData.specialty} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>License Authority</label>
          <input
            name="licenseAuthority"
            value={formData.licenseAuthority}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Employment Type</label>
          <select
            name="employmentType"
            value={formData.employmentType}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option>Permanent</option>
            <option>Contract</option>
            <option>Consultant</option>
            <option>Intern</option>
          </select>
        </div>

        <div className="form-group">
          <label>Joining Date</label>
          <input
            type="date"
            name="joiningDate"
            value={formData.joiningDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <div className="form-actions">
          <button className="btn-primary" type="submit">Save</button>
          <button className="btn-secondary" type="reset">Reset</button>
        </div>
      </form>
    </div>
  );
}

export default EmployeeForm;
