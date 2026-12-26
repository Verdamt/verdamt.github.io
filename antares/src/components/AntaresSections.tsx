import { MotionConfig } from 'motion/react'
import { CapabilitiesSection } from './CapabilitiesSection'
import { Footer } from './Footer'
import { InstallSection } from './InstallSection'
import { MaroonFieldBackground } from './MaroonFieldBackground'
import { ShowcaseSection } from './ShowcaseSection'
import { SpecsSection } from './SpecsSection'

export default function AntaresSections() {
  return (
    <MotionConfig reducedMotion="user">
      <MaroonFieldBackground>
        <ShowcaseSection />
        <CapabilitiesSection />
        <SpecsSection />
        <InstallSection />
        <Footer />
      </MaroonFieldBackground>
    </MotionConfig>
  )
}
