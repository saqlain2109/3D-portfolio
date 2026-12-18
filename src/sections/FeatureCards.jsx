import React from 'react'
import { abilities } from '../constants'
import Reveal from '../components/Reveal'

const FeatureCards = () => {
  return (
    <div className='w-full padding-x-lg'>
      <div className='mx-auto grid-3-cols'>
        {abilities.map(({imgPath, title, desc}, index)=>(
            <Reveal key={title} delay={index * 0.1} className='card-border rounded-xl p-8 flex flex-col gap-4 hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300'>
                <div className='size-14 flex items-center justify-center rounded-full'>
                  <img src={imgPath} alt={title} loading="lazy" />
                </div>
                <h3 className='text-white text-2xl font-semibold mt-2'>{title}</h3>
                <p className='text-white-50 text-lg'>{desc}</p>
            </Reveal>
        ))}
      </div>
    </div>
  )
}

export default FeatureCards
