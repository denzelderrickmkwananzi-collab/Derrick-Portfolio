import 'react'
import Hero from './Home/hero'
import About from './About/about'
import Projects from './Home/projects'
import Ways from './Stack/ways'
import Soft from './Home/soft'
import Ready from './Home/ready'

const page = () => {
  return (
    <div>
      <Hero />
      <About />
      <Ready />
      <Projects />
      <Soft />
      <Ways />
    </div>
  )
}

export default page
