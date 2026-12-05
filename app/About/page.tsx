import 'react'
import About from './about'
import Soft from '../Home/soft'
import AboutIntro from './intro'
import Dev from '../components/dev'
import AboutMe from './me'
import Tools from '../components/tool'

const page = () => {
  return (
    <div>
      <AboutIntro />
      <Dev />
      <AboutMe />
      <Tools />
      <About />
      <Soft />
    </div>
  )
}

export default page
