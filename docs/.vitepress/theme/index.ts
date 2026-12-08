import type { Theme } from 'vitepress'
import FusionLayout from './layouts/FusionLayout.vue'
import HomeFusionHero from './components/HomeFusionHero.vue'
import GuangsuyunFixedPlans from './components/GuangsuyunFixedPlans.vue'
import BrandDirectory from './components/BrandDirectory.vue'
import CompatibilityMatrix from './components/CompatibilityMatrix.vue'
import ObservatorySpeedChart from './components/ObservatorySpeedChart.vue'
import AvailabilityMatrix from './components/AvailabilityMatrix.vue'
import NetworkPathDiagram from './components/NetworkPathDiagram.vue'
import EvidenceGallery from './components/EvidenceGallery.vue'
import PricingRankTable from './components/PricingRankTable.vue'
import AffiliateCta from './components/AffiliateCta.vue'
import PromoCopyButton from './components/PromoCopyButton.vue'
import HomeCommercialGrid from './components/HomeCommercialGrid.vue'
import BrandPlanTable from './components/BrandPlanTable.vue'
import BrandOfferCard from './components/BrandOfferCard.vue'
import ToolCompatibilityChecker from './components/tools/ToolCompatibilityChecker.vue'
import ToolMultiDeviceChecklist from './components/tools/ToolMultiDeviceChecklist.vue'
import ToolClientCompare from './components/tools/ToolClientCompare.vue'
import ToolBrandCompare from './components/tools/ToolBrandCompare.vue'
import ToolBudgetCalculator from './components/tools/ToolBudgetCalculator.vue'
import ToolTrafficCalculator from './components/tools/ToolTrafficCalculator.vue'
import ToolUnitCostCalculator from './components/tools/ToolUnitCostCalculator.vue'
import ToolAiStreamingLookup from './components/tools/ToolAiStreamingLookup.vue'
import ToolTroubleshooter from './components/tools/ToolTroubleshooter.vue'
import ToolEvidenceFinder from './components/tools/ToolEvidenceFinder.vue'

import './styles/tokens.css'
import './styles/layout.css'
import './styles/motion.css'
import './styles/observatory.css'

export default {
  Layout: FusionLayout,
  enhanceApp({ app }) {
    app.component('HomeFusionHero', HomeFusionHero)
    app.component('GuangsuyunFixedPlans', GuangsuyunFixedPlans)
    app.component('BrandDirectory', BrandDirectory)
    app.component('CompatibilityMatrix', CompatibilityMatrix)
    app.component('ObservatorySpeedChart', ObservatorySpeedChart)
    app.component('AvailabilityMatrix', AvailabilityMatrix)
    app.component('NetworkPathDiagram', NetworkPathDiagram)
    app.component('EvidenceGallery', EvidenceGallery)
    app.component('PricingRankTable', PricingRankTable)
    app.component('AffiliateCta', AffiliateCta)
    app.component('PromoCopyButton', PromoCopyButton)
    app.component('HomeCommercialGrid', HomeCommercialGrid)
    app.component('BrandPlanTable', BrandPlanTable)
    app.component('BrandOfferCard', BrandOfferCard)
    app.component('ToolCompatibilityChecker', ToolCompatibilityChecker)
    app.component('ToolMultiDeviceChecklist', ToolMultiDeviceChecklist)
    app.component('ToolClientCompare', ToolClientCompare)
    app.component('ToolBrandCompare', ToolBrandCompare)
    app.component('ToolBudgetCalculator', ToolBudgetCalculator)
    app.component('ToolTrafficCalculator', ToolTrafficCalculator)
    app.component('ToolUnitCostCalculator', ToolUnitCostCalculator)
    app.component('ToolAiStreamingLookup', ToolAiStreamingLookup)
    app.component('ToolTroubleshooter', ToolTroubleshooter)
    app.component('ToolEvidenceFinder', ToolEvidenceFinder)
  }
} satisfies Theme
