import React, { useEffect, useState } from "react";
import "./Job.css";
import Popup from 'reactjs-popup';

const Jobs = () => {

    const [jobs, setjobs] = useState([]);
    const [currentpage, setcurrentpage] = useState(1);
    const [isadmin, setisadmin] = useState(false);

    const jobperpage = 6;
    const indexoflastjobs = currentpage * jobperpage;
    const indexoffirstjob = indexoflastjobs - jobperpage;
    const currentjob = jobs.slice(indexoffirstjob, indexoflastjobs);
    const totalpage = Math.ceil(jobs.length / jobperpage);

    useEffect(() => {
        fetch('http://localhost:5000/getjoblists')
            .then(res => res.json())
            .then(result => setjobs(result))
            .catch(err => console.log(err));

        const adminstatus = localStorage.getItem('isAdmin');
        if (adminstatus === "true") {
            setisadmin(true);
        }
    }, []);

    const AddJobForm = ({ close }) => {

        const [job, setJob] = useState({
            company: '',
            role_title: '',
            description: '',
            location: '',
            salary: '',
            last_date:''
        });

        const handleSubmit = (e) => {
            e.preventDefault();

            fetch("http://localhost:5000/addjobs", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(job)
            })
                .then(res => res.json())
                .then(data => {
                    alert("Job Added Successfully");
                    close();
                    window.location.reload();
                })
                .catch(err => console.log(err));
        };

        return (
            <div className="popup-box px-0">
                <h2 className="text-white">Add Job</h2>

                <input className="mb-2"
                    placeholder="Role Title"
                    onChange={(e) => setJob({ ...job, role_title: e.target.value })}
                />

                <input className="mb-2"
                    placeholder="Company"
                    onChange={(e) => setJob({ ...job, company: e.target.value })}
                />

                <input className="mb-2"
                    placeholder="Location"
                    onChange={(e) => setJob({ ...job, location: e.target.value })}
                />

                <input className="mb-2"
                    placeholder="Salary"
                    onChange={(e) => setJob({ ...job, salary: e.target.value })}
                />

                <input className="mb-2"
                    placeholder="Description"
                    onChange={(e) => setJob({ ...job, description: e.target.value })}
                />
                <input 
  type="date"
  className="mb-2"
  onChange={(e) => setJob({ ...job, last_date: e.target.value })}
/>

                <div className="mt-2">
                    <button className="btn btn-danger" onClick={close}>
                        Close
                    </button>

                    <button className="btn btn-success ms-2" onClick={handleSubmit}>
                        Submit
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="jobs-page container py-5">

            <h1 className="text-center fw-bold mb-3">Find Your Dream Job</h1>

            {isadmin && (
                <Popup
                    trigger={<button className="btn btn-success mb-3">Add</button>}
                    modal
                    nested
                >
                    {(close) => <AddJobForm close={close} />}
                </Popup>
            )}

            <div className="row pe-4">
                {currentjob.map(items => (
                    <div className="col-md-4 py-2" key={items.job_id}>
                        <div className="job-card">
                            <div className="job-header">
                                <h5>{items.role_title}</h5>
                                <span className="salary">{items.salary}</span>
                            </div>

                            <p className="company">{items.company} • {items.location}</p>

                            <p className="description">{items.description}</p>

                            <div className="job-footer">
                                <span className="type">{items.location}</span>
                                <button className="apply-btn">Apply Now</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="text-center mt-5"> <p className="job-quote"> "Choose a job you love, and you will never have to work a day in your life." </p> </div>
            <div className="pagination-container">

                <button
                    className="page-btn"
                    onClick={() => setcurrentpage(currentpage - 1)}
                    disabled={currentpage === 1}
                >
                    ←
                </button>

                {[...Array(totalpage)].map((_, index) => (
                    <button
                        key={index}
                        className={`page-number ${currentpage === index + 1 ? "active" : ""}`}
                        onClick={() => setcurrentpage(index + 1)}
                    >
                        {index + 1}
                    </button>
                ))}

                <button
                    className="page-btn"
                    onClick={() => setcurrentpage(currentpage + 1)}
                    disabled={currentpage === totalpage}
                >
                    →
                </button>

            </div>

        </div>
    );
};

export default Jobs;