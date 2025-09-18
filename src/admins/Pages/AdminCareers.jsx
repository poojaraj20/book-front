import React, { useState, useEffect } from "react";
import AdminHeader from "../Components/AdminHeader";
import AdminSidebar from "../Components/AdminSidebar";
import { FaTrash } from "react-icons/fa";

function AdminCareers() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [jobDetails, setJobDetails] = useState({
    title: "",
    location: "",
    jobType: "",
    salary: "",
    qualification: "",
    experience: "",
    description: "",
  });

  const [jobs, setJobs] = useState([]); // store all jobs

  // Load jobs from localStorage on mount
  useEffect(() => {
    const storedJobs = localStorage.getItem("jobs");
    if (storedJobs) {
      setJobs(JSON.parse(storedJobs));
    }
  }, []);

  // Save jobs to localStorage whenever jobs change
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  // Add Job
  const handleAddJob = () => {
    if (jobDetails.title.trim() === "") {
      return alert("Job Title is required!");
    }

    setJobs([...jobs, { ...jobDetails, id: Date.now() }]);

    // reset form
    setJobDetails({
      title: "",
      location: "",
      jobType: "",
      salary: "",
      qualification: "",
      experience: "",
      description: "",
    });

    // close modal after adding
    setIsModalOpen(false);
  };

  // Delete Job
  const handleDeleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  return (
    <div className="min-h-screen bg-yellow-50">
      {/* Admin Header */}
      <AdminHeader />

      <div className="flex">
        {/* Sidebar */}
        <div className="w-1/5 bg-gray-100 min-h-screen">
          <AdminSidebar />
        </div>

        {/* Main Content */}
        <div className="w-4/5 p-6">
          <h1 className="text-3xl font-bold text-center mb-6">Careers</h1>

          {/* Tabs */}
          <div className="flex justify-center gap-4 mb-6">
            <button className="px-6 py-2 border rounded-md bg-white shadow hover:bg-gray-100">
              Job List
            </button>
            <button className="px-6 py-2 border rounded-md bg-white shadow hover:bg-gray-100">
              View Applicant
            </button>
          </div>

          {/* Search + Add */}
          <div className="flex justify-between items-center mb-6">
            <input
              type="text"
              placeholder="Search Job"
              className="p-2 border rounded-md w-1/3"
            />
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Add
            </button>
          </div>

          {/* Job Cards */}
          <div className="space-y-4">
            {jobs.length === 0 ? (
              <p className="text-center text-gray-500">No jobs available.</p>
            ) : (
              jobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-gradient-to-b from-yellow-100 to-yellow-200 p-6 rounded-lg shadow-md relative"
                >
                  {/* Delete button */}
                  <button
                    onClick={() => handleDeleteJob(job.id)}
                    className="absolute top-4 right-4 text-red-600 hover:text-red-800"
                  >
                    <FaTrash />
                  </button>

                  <h2 className="text-xl font-bold mb-2">{job.title}</h2>
                  <p>{job.location}</p>
                  <p>Job Type: {job.jobType}</p>
                  <p className="font-semibold text-green-700">
                    Salary: {job.salary}
                  </p>
                  <p>Qualification: {job.qualification}</p>
                  <p>Experience: {job.experience}</p>
                  <p className="mt-2 text-gray-700">
                    Description: {job.description}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-1/2 shadow-lg">
            <h2 className="text-xl font-bold mb-4">Add New Job</h2>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Job Title"
                value={jobDetails.title}
                onChange={(e) =>
                  setJobDetails({ ...jobDetails, title: e.target.value })
                }
                className="p-2 border rounded"
              />
              <input
                type="text"
                placeholder="Location"
                value={jobDetails.location}
                onChange={(e) =>
                  setJobDetails({ ...jobDetails, location: e.target.value })
                }
                className="p-2 border rounded"
              />
              <input
                type="text"
                placeholder="Job Type"
                value={jobDetails.jobType}
                onChange={(e) =>
                  setJobDetails({ ...jobDetails, jobType: e.target.value })
                }
                className="p-2 border rounded"
              />
              <input
                type="text"
                placeholder="Salary"
                value={jobDetails.salary}
                onChange={(e) =>
                  setJobDetails({ ...jobDetails, salary: e.target.value })
                }
                className="p-2 border rounded"
              />
              <input
                type="text"
                placeholder="Qualification"
                value={jobDetails.qualification}
                onChange={(e) =>
                  setJobDetails({
                    ...jobDetails,
                    qualification: e.target.value,
                  })
                }
                className="p-2 border rounded"
              />
              <input
                type="text"
                placeholder="Experience"
                value={jobDetails.experience}
                onChange={(e) =>
                  setJobDetails({ ...jobDetails, experience: e.target.value })
                }
                className="p-2 border rounded"
              />
            </div>
            <textarea
              placeholder="Description"
              value={jobDetails.description}
              onChange={(e) =>
                setJobDetails({ ...jobDetails, description: e.target.value })
              }
              className="w-full p-2 border rounded mt-4"
              rows="3"
            />

            {/* Buttons */}
            <div className="flex justify-end mt-4 gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                onClick={handleAddJob}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Add Job
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminCareers;
