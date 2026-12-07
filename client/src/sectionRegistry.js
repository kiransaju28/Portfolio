import Heading from './components/sections/Heading'
import Passion from './components/sections/Passion'
import Projects from './components/sections/Projects'
import FintechCase from './components/sections/FintechCase'

const sectionRegistry = {
  heading: Heading,
  passion: Passion,
  projects: Projects,
  fintech: FintechCase
}

export const navLabels = {
  heading: 'Home',
  passion: 'Passion',
  projects: 'Projects',
  fintech: 'Fintech'
}

export default sectionRegistry
