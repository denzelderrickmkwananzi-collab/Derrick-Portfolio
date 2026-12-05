import 'react'
import Tools from '../components/tool'
import Dev from '../components/dev'
import Build from './build'
import Strength from './strength'
import Quality from './quality'
import Call from './call'

const page = () => {
  return (
    <div>
      <Build />
      <Dev />
      <Strength />
      <Tools />
      <Quality />
      <Dev />
      <Call />
    </div>
  )
}

export default page
