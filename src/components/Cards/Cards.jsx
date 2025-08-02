import React from 'react'
import './Cards.css'


const Cards = () => {
  return (
    <div className='projects'>
        <div className="title">
            <h4>Our Diverse Projects</h4>
        </div>

    <div className="card-box">
        <div className="project-card">
            <div className="project-img">
                <img src="src/assets/NTS-Kaamigo.jpg" alt="" />
            </div>
            <div className="project-name">
                <h5>Kaamigo</h5>
                <p>qweertryt</p>
            </div>
            <div className="btn">
                <button>View Items</button>
            </div>
        </div>
        <div className="project-card">
            <div className="project-img">
                <img src="src/assets/NTS-Library.jpg" alt="" />
            </div>
            <div className="project-name">
                <h5>NTS Library</h5>
                <p>qweertryt</p>
            </div>
            <div className="btn">
                <button>View Items</button>
            </div>
        </div>
        <div className="project-card">
            <div className="project-img">
                <img src="src/assets/NTS-Voyags.jpg" alt="" />
            </div>
            <div className="project-name">
                <h5>NTS Voyags</h5>
                <p>qweertryt</p>
            </div>
            <div className="btn">
                <button>View Items</button>
            </div>
        </div>
    </div>    
    <div className="card-box">  
        <div className="project-card">
            <div className="project-img">
                 <img src="src/assets/NTS-School.jpg" alt="" />
            </div>
            <div className="project-name">
                <h5>NTS School</h5>
                <p>qweertryt</p>
            </div>
            <div className="btn">
                <button>View Items</button>
            </div>
        </div>
        <div className="project-card">
            <div className="project-img">
                 <img src="src/assets/NTS-Sawaari.jpg" alt="" />
            </div>
            <div className="project-name">
                <h5>NTS Sawaari</h5>
                <p>qweertryt</p>
            </div>
            <div className="btn">
                <button>View Items</button>
            </div>
        </div>
        <div className="project-card">
            <div className="project-img">
                 <img src="src/assets/NTS-Mail.jpg" alt="" />
            </div>
            <div className="project-name">
                <h5>NTS Mail</h5>
                <p>qweertryt</p>
            </div>
            <div className="btn">
                <button>View Items</button>
            </div>
        </div> 
        

        </div>
        <hr />
    </div>
  )
}

export default Cards