import React from 'react'
import pdf from "./pdf/resume.pdf"
import hero from './data/hero.json/'





const Home = () => {
  console.log(hero.imgSrc)
  return (
    <>
      <div className='container home'>
        <div className='left'>
          <h1>Lorem ipsum dolor sit, aate rem velit tempore quia
           quibusdam esse. Minus, distinctio.</h1>

          <a href={pdf}

            download="resume.pdf"
            className='btn btn-outline-warning'>Download Resume</a>
        </div>
        <div className='right'>
          <div className="img">
           <img src={`/assets/Images/${hero.imgSrc}`} alt=''/>
          </div>
        </div>

      </div>


    </>
  )
}

export default Home
