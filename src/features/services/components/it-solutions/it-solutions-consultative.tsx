import { ITSolutionsIntro } from './it-solutions-intro'
import { ITSolutionsMethodology } from './it-solutions-methodology'
import { ITSolutionsMindset } from './it-solutions-mindset'
import { ITSolutionsScenarios } from './it-solutions-scenarios'

/**
 * The IT Solutions story as four separate page sections: intro, problem
 * scenarios, mindset and outcomes, then the methodology. Used on the home
 * page and the Services overview.
 */
export function ITSolutionsConsultative() {
  return (
    <>
      <ITSolutionsIntro />
      <ITSolutionsScenarios />
      <ITSolutionsMindset />
      <ITSolutionsMethodology />
    </>
  )
}
