import React from 'react'
import './Hero.css'
import Jobs from './Jobs'
const Home = () => {
  return (
    <>
    <section className='hero-section d-flex align-items-center justify-content-center text-center'>
      <div className="hero-content">
        <h1 className='text-white fw-bold'>
          Find your <span className="highlight">dream job</span> now
        </h1>

        <p className='text-white fw-bold'>
          Explore thousands of job opportunities with ease and get updates for your next step
        </p>

        <div className="search-box d-flex mt-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search job titles, skills..."
          />
          <button className="btn btn-primary ms-2">Search Jobs</button>
        </div>
        <div className="mt-5">
          <button className="btn btn-light">
            Join With Us...
          </button>
        </div>
      </div>
    </section>
    
    <Jobs/>
    </>
  )
}

export default Home