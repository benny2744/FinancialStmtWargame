
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { Shield, Copy, ArrowLeft, Calculator, Search, FileText } from 'lucide-react'
import Link from 'next/link'
import { useToast } from '@/hooks/use-toast'

const INDUSTRIES = [
  { value: 'retail', label: 'Retail' },
  { value: 'hospitality', label: 'Hospitality' },
  { value: 'app_software', label: 'App/Software' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'electronics', label: 'Electronics' }
]

const INVESTIGATION_AREAS = [
  { id: 'revenue_quality', label: 'Revenue Quality', description: 'Unusual revenue patterns, timing, or recognition issues' },
  { id: 'expense_timing', label: 'Expense Timing', description: 'Capitalization of expenses, timing manipulation' },
  { id: 'inventory_valuation', label: 'Inventory Valuation', description: 'Overvaluation, obsolescence, existence' },
  { id: 'related_parties', label: 'Related Party Transactions', description: 'Undisclosed relationships, circular transactions' },
  { id: 'cash_flow_quality', label: 'Cash Flow Quality', description: 'Operating vs financing distinctions, timing' },
  { id: 'asset_quality', label: 'Asset Quality', description: 'Impairment, existence, valuation issues' }
]

const ANALYSIS_TOOLS = [
  { value: 'ratio_analysis', label: 'Financial Ratio Analysis', icon: Calculator },
  { value: 'investigation_questions', label: 'Investigation Questions', icon: Search },
  { value: 'forensic_planning', label: 'Forensic Planning', icon: FileText }
]

const INDUSTRY_BENCHMARKS = {
  retail: {
    grossMargin: '25-35%',
    netMargin: '2-5%',
    currentRatio: '1.5-2.5',
    inventoryDays: '45-90',
    arDays: '30-45'
  },
  hospitality: {
    grossMargin: '70-80%',
    netMargin: '10-15%',
    currentRatio: '0.8-1.5',
    inventoryDays: '5-15',
    arDays: '15-30'
  },
  app_software: {
    grossMargin: '75-90%',
    netMargin: '15-25%',
    currentRatio: '2.0-4.0',
    inventoryDays: 'N/A',
    arDays: '30-60'
  },
  manufacturing: {
    grossMargin: '20-40%',
    netMargin: '3-8%',
    currentRatio: '1.5-3.0',
    inventoryDays: '60-120',
    arDays: '45-75'
  },
  electronics: {
    grossMargin: '15-30%',
    netMargin: '2-6%',
    currentRatio: '1.8-3.5',
    inventoryDays: '30-60',
    arDays: '30-50'
  }
}

export default function AuditTeamPage() {
  const [formData, setFormData] = useState({
    companyName: '',
    industry: '',
    // Year 3 Financial Data for Analysis
    year3Revenue: '',
    year3Cogs: '',
    year3OpEx: '',
    year3NetIncome: '',
    year3TotalAssets: '',
    year3CurrentAssets: '',
    year3CurrentLiab: '',
    year3Inventory: '',
    year3AR: '',
    year3OperatingCF: '',
    // Year 2 for Comparison
    year2Revenue: '',
    year2NetIncome: '',
    year2TotalAssets: '',
    year2Inventory: '',
    year2AR: '',
    // Investigation Focus
    selectedAreas: [] as string[],
    analysisType: '',
    specificConcerns: '',
    customBenchmarks: ''
  })
  const [generatedPrompt, setGeneratedPrompt] = useState('')
  const [promptTitle, setPromptTitle] = useState('')
  const { toast } = useToast()

  const handleAreaChange = (areaId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        selectedAreas: [...prev.selectedAreas, areaId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        selectedAreas: prev.selectedAreas.filter(id => id !== areaId)
      }))
    }
  }

  const getBenchmarks = () => {
    if (!formData.industry) return null
    return INDUSTRY_BENCHMARKS[formData.industry as keyof typeof INDUSTRY_BENCHMARKS]
  }

  const calculateRatios = () => {
    const revenue = parseFloat(formData.year3Revenue) || 0
    const cogs = parseFloat(formData.year3Cogs) || 0  
    const netIncome = parseFloat(formData.year3NetIncome) || 0
    const currentAssets = parseFloat(formData.year3CurrentAssets) || 0
    const currentLiab = parseFloat(formData.year3CurrentLiab) || 0
    const inventory = parseFloat(formData.year3Inventory) || 0
    const ar = parseFloat(formData.year3AR) || 0

    return {
      grossMargin: revenue > 0 ? (((revenue - cogs) / revenue) * 100).toFixed(1) + '%' : 'N/A',
      netMargin: revenue > 0 ? ((netIncome / revenue) * 100).toFixed(1) + '%' : 'N/A',
      currentRatio: currentLiab > 0 ? (currentAssets / currentLiab).toFixed(2) : 'N/A',
      inventoryDays: cogs > 0 && inventory > 0 ? ((inventory / (cogs / 365)).toFixed(0)) + ' days' : 'N/A',
      arDays: revenue > 0 && ar > 0 ? ((ar / (revenue / 365)).toFixed(0)) + ' days' : 'N/A'
    }
  }

  const generateRatioAnalysisPrompt = () => {
    const ratios = calculateRatios()
    const benchmarks = getBenchmarks()
    const selectedAreaNames = formData.selectedAreas.map(id => 
      INVESTIGATION_AREAS.find(area => area.id === id)?.label
    ).filter(Boolean)

    return `You are a forensic accounting expert conducting ratio analysis for a financial fraud investigation. Analyze the following company's Year 3 financial ratios and identify potential red flags or areas requiring further investigation.

COMPANY INFORMATION:
- Company: ${formData.companyName}
- Industry: ${INDUSTRIES.find(i => i.value === formData.industry)?.label}

CALCULATED YEAR 3 RATIOS:
- Gross Margin: ${ratios.grossMargin}
- Net Profit Margin: ${ratios.netMargin}  
- Current Ratio: ${ratios.currentRatio}
- Inventory Days: ${ratios.inventoryDays}
- Accounts Receivable Days: ${ratios.arDays}

INDUSTRY BENCHMARKS:
- Gross Margin: ${benchmarks?.grossMargin}
- Net Profit Margin: ${benchmarks?.netMargin}
- Current Ratio: ${benchmarks?.currentRatio}
- Inventory Days: ${benchmarks?.inventoryDays}
- Accounts Receivable Days: ${benchmarks?.arDays}

${formData.customBenchmarks ? `ADDITIONAL BENCHMARKS/CONTEXT:\n${formData.customBenchmarks}\n` : ''}

YEAR-OVER-YEAR COMPARISON (if available):
${formData.year2Revenue ? `- Revenue Growth: ${formData.year3Revenue && formData.year2Revenue ? (((parseFloat(formData.year3Revenue) / parseFloat(formData.year2Revenue)) - 1) * 100).toFixed(1) + '%' : 'N/A'}` : ''}
${formData.year2NetIncome ? `- Net Income Growth: ${formData.year3NetIncome && formData.year2NetIncome ? (((parseFloat(formData.year3NetIncome) / parseFloat(formData.year2NetIncome)) - 1) * 100).toFixed(1) + '%' : 'N/A'}` : ''}

AREAS OF INVESTIGATION FOCUS:
${selectedAreaNames.length > 0 ? selectedAreaNames.map(name => `- ${name}`).join('\n') : '- General financial statement analysis'}

${formData.specificConcerns ? `SPECIFIC CONCERNS:\n${formData.specificConcerns}\n` : ''}

ANALYSIS REQUIREMENTS:

1. RATIO INTERPRETATION:
   - Compare each ratio to industry benchmarks
   - Identify significant deviations and their potential meanings
   - Assess the overall financial health and performance trends
   - Flag any ratios that seem inconsistent with each other

2. RED FLAG IDENTIFICATION:
   - Highlight ratios that suggest potential fraud schemes
   - Identify relationships between ratios that don't make sense
   - Point out any dramatic improvements that seem unrealistic
   - Note ratios that conflict with stated business conditions

3. INVESTIGATIVE PRIORITIES:
   - Rank the areas that need immediate investigation
   - Suggest specific fraud schemes that the ratios might indicate
   - Recommend additional data or analysis needed
   - Identify the most suspicious trends or patterns

4. FOLLOW-UP QUESTIONS:
   - Generate specific questions for management about unusual ratios
   - Suggest documents or evidence to request
   - Recommend audit procedures for high-risk areas
   - Propose analytical procedures for further testing

5. SUMMARY ASSESSMENT:
   - Overall likelihood of financial statement manipulation
   - Most probable fraud schemes based on ratio patterns
   - Confidence level in the analysis and any limitations
   - Strategic approach for the investigation

Provide actionable insights that can guide the audit team's investigation strategy.`
  }

  const generateInvestigationPrompt = () => {
    const selectedAreaDetails = formData.selectedAreas.map(id => 
      INVESTIGATION_AREAS.find(area => area.id === id)
    ).filter(Boolean)

    const revenueGrowth = formData.year2Revenue && formData.year3Revenue 
      ? `- Revenue Growth: ${(((parseFloat(formData.year3Revenue) / parseFloat(formData.year2Revenue)) - 1) * 100).toFixed(1)}%`
      : ''

    return `You are a forensic investigator preparing detailed investigation questions for a suspected financial fraud case. Generate comprehensive, probing questions that will help uncover potential manipulation in the target company's financial statements.

COMPANY CONTEXT:
- Company: ${formData.companyName}
- Industry: ${INDUSTRIES.find(i => i.value === formData.industry)?.label}

TARGET INVESTIGATION AREAS:
${selectedAreaDetails.map(area => `
• ${area?.label}
  Focus: ${area?.description}
`).join('')}

FINANCIAL DATA CONTEXT:
- Year 3 Revenue: $${formData.year3Revenue || '[Amount]'}
- Year 3 Net Income: $${formData.year3NetIncome || '[Amount]'}
- Operating Cash Flow: $${formData.year3OperatingCF || '[Amount]'}
${revenueGrowth}

${formData.specificConcerns ? 'SPECIFIC CONCERNS:\n' + formData.specificConcerns + '\n' : ''}

GENERATE INVESTIGATION QUESTIONS FOR:

1. MANAGEMENT INTERVIEWS:
   - Strategic questions about business operations and decisions
   - Technical questions about accounting policies and changes
   - Probing questions about unusual transactions or timing
   - Questions designed to test consistency in explanations
   - Follow-up questions based on likely responses

2. DOCUMENTATION REQUESTS:
   - Specific documents to request for each investigation area
   - Supporting evidence that should exist if transactions are legitimate
   - Internal communications and approvals to examine
   - External confirmations and third-party evidence

3. ANALYTICAL PROCEDURES:
   - Data analysis techniques for each focus area
   - Comparisons and benchmarks to perform
   - Trend analyses and pattern recognition approaches
   - Statistical tests and sampling strategies

4. SUBSTANTIVE TESTING:
   - Detailed transaction testing procedures
   - Journal entry analysis and testing
   - Cut-off testing and timing verification
   - Existence and valuation procedures

5. INFORMATION GATHERING:
   - Industry research and benchmarking questions
   - Competitor analysis and market condition inquiries
   - Customer and supplier verification procedures
   - Technology and system control assessments

6. RED FLAG DETECTION:
   - Warning signs to watch for during interviews
   - Documentation patterns that indicate manipulation
   - Behavioral indicators of deceptive responses
   - Inconsistencies between different evidence sources

7. STRATEGIC APPROACH:
   - Order of investigation steps for maximum effectiveness
   - Coordination between team members and specialties
   - Timeline and resource allocation recommendations
   - Contingency plans for different investigation outcomes

Make the questions specific, actionable, and designed to uncover the truth while maintaining professional skepticism. Include both direct and indirect approaches to gathering evidence.`
  }

  const generateForensicPlanPrompt = () => {
    const selectedAreaDetails = formData.selectedAreas.map(id => 
      INVESTIGATION_AREAS.find(area => area.id === id)
    ).filter(Boolean)

    return `You are a forensic accounting expert developing a comprehensive investigation plan for a suspected financial fraud case. Create a detailed, step-by-step forensic plan that will systematically uncover and document potential fraud schemes.

TARGET COMPANY:
- Company: ${formData.companyName}
- Industry: ${INDUSTRIES.find(i => i.value === formData.industry)?.label}

SUSPECTED FRAUD AREAS:
${selectedAreaDetails.map(area => `
• ${area?.label}
  Description: ${area?.description}
`).join('')}

KEY FINANCIAL METRICS:
- Year 3 Revenue: $${formData.year3Revenue || '[Amount]'}
- Year 3 Net Income: $${formData.year3NetIncome || '[Amount]'}
- Total Assets: $${formData.year3TotalAssets || '[Amount]'}
- Operating Cash Flow: $${formData.year3OperatingCF || '[Amount]'}

${formData.specificConcerns ? `SPECIFIC CONCERNS:\n${formData.specificConcerns}\n` : ''}

DEVELOP A COMPREHENSIVE FORENSIC PLAN:

1. INVESTIGATION FRAMEWORK:
   - Overall investigation objectives and success criteria
   - Risk assessment and materiality considerations
   - Resource requirements and team composition
   - Timeline and milestone planning
   - Coordination with legal and compliance teams

2. EVIDENCE GATHERING STRATEGY:
   - Priority order for collecting different types of evidence
   - Digital forensics and data preservation protocols
   - Document collection and chain of custody procedures
   - Interview scheduling and witness protection plans
   - External confirmation and third-party verification

3. ANALYTICAL APPROACH:
   - Data analytics techniques for pattern recognition
   - Statistical analysis and sampling methodologies
   - Ratio analysis and trend identification
   - Benchmarking against industry standards
   - Predictive modeling and anomaly detection

4. TESTING PROCEDURES:
   - Substantive testing protocols for each fraud area
   - Journal entry testing and unusual transaction analysis
   - Cut-off testing and timing verification procedures
   - Existence and valuation testing approaches
   - Management override and control testing

5. TECHNOLOGY UTILIZATION:
   - Forensic software tools and data analysis platforms
   - Electronic discovery and email analysis
   - Database interrogation and system log review
   - Automated testing scripts and continuous monitoring
   - Visualization tools for presenting findings

6. DOCUMENTATION REQUIREMENTS:
   - Evidence documentation standards and formats
   - Working paper organization and review protocols
   - Chain of custody and evidence integrity procedures
   - Report writing and findings presentation methods
   - Legal admissibility and expert testimony preparation

7. RISK MITIGATION:
   - Identification of investigation risks and limitations
   - Contingency planning for different scenarios
   - Quality control and peer review processes
   - Professional skepticism and bias management
   - Communication protocols with stakeholders

8. REPORTING AND COMMUNICATION:
   - Interim reporting schedule and progress updates
   - Final report structure and key findings presentation
   - Management letter and recommendation development
   - Coordination with audit committees and boards
   - External reporting obligations and notifications

9. FOLLOW-UP ACTIONS:
   - Remediation planning and control improvements
   - Ongoing monitoring and surveillance procedures
   - Training and awareness program development
   - Policy and procedure enhancements
   - Recovery and restitution planning

Create a practical, executable plan that maximizes the likelihood of uncovering fraud while maintaining professional standards and legal compliance.`
  }

  const generatePrompt = () => {
    if (!formData.companyName || !formData.industry || !formData.analysisType) {
      toast({
        title: "Missing Information",
        description: "Please fill in company name, industry, and select an analysis type",
        variant: "destructive"
      })
      return
    }

    let prompt = ''
    let title = ''

    switch (formData.analysisType) {
      case 'ratio_analysis':
        prompt = generateRatioAnalysisPrompt()
        title = 'Financial Ratio Analysis'
        break
      case 'investigation_questions':
        prompt = generateInvestigationPrompt()
        title = 'Investigation Questions'
        break
      case 'forensic_planning':
        prompt = generateForensicPlanPrompt()
        title = 'Forensic Investigation Plan'
        break
      default:
        return
    }

    setGeneratedPrompt(prompt)
    setPromptTitle(title)
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt)
      toast({
        title: "Copied!",
        description: "Prompt copied to clipboard successfully"
      })
    } catch (err) {
      toast({
        title: "Copy Failed",
        description: "Failed to copy prompt to clipboard",
        variant: "destructive"
      })
    }
  }

  const benchmarks = getBenchmarks()

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center">
            <Shield className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Audit Team Tools</h1>
              <p className="text-green-600">Generate AI prompts for forensic analysis and investigation planning</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="space-y-6">
            {/* Company Info */}
            <Card>
              <CardHeader>
                <CardTitle>Company Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="companyName">Company Name *</Label>
                  <Input
                    id="companyName"
                    value={formData.companyName}
                    onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))}
                    placeholder="e.g., TechFlow Solutions"
                  />
                </div>

                <div>
                  <Label>Industry *</Label>
                  <Select value={formData.industry} onValueChange={(value) => setFormData(prev => ({ ...prev, industry: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {INDUSTRIES.map((industry) => (
                        <SelectItem key={industry.value} value={industry.value}>
                          {industry.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {benchmarks && (
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">Industry Benchmarks</h4>
                    <div className="text-sm text-blue-700 grid grid-cols-2 gap-2">
                      <div>Gross Margin: {benchmarks.grossMargin}</div>
                      <div>Net Margin: {benchmarks.netMargin}</div>
                      <div>Current Ratio: {benchmarks.currentRatio}</div>
                      <div>Inventory Days: {benchmarks.inventoryDays}</div>
                      <div>AR Days: {benchmarks.arDays}</div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Financial Data */}
            <Card>
              <CardHeader>
                <CardTitle>Year 3 Financial Data</CardTitle>
                <CardDescription>Enter the suspicious Year 3 figures from the Fraud Team</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="year3Revenue">Revenue</Label>
                    <Input
                      id="year3Revenue"
                      value={formData.year3Revenue}
                      onChange={(e) => setFormData(prev => ({ ...prev, year3Revenue: e.target.value }))}
                      placeholder="1,200,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="year3Cogs">Cost of Goods Sold</Label>
                    <Input
                      id="year3Cogs"
                      value={formData.year3Cogs}
                      onChange={(e) => setFormData(prev => ({ ...prev, year3Cogs: e.target.value }))}
                      placeholder="650,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="year3NetIncome">Net Income</Label>
                    <Input
                      id="year3NetIncome"
                      value={formData.year3NetIncome}
                      onChange={(e) => setFormData(prev => ({ ...prev, year3NetIncome: e.target.value }))}
                      placeholder="150,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="year3CurrentAssets">Current Assets</Label>
                    <Input
                      id="year3CurrentAssets"
                      value={formData.year3CurrentAssets}
                      onChange={(e) => setFormData(prev => ({ ...prev, year3CurrentAssets: e.target.value }))}
                      placeholder="800,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="year3CurrentLiab">Current Liabilities</Label>
                    <Input
                      id="year3CurrentLiab"
                      value={formData.year3CurrentLiab}
                      onChange={(e) => setFormData(prev => ({ ...prev, year3CurrentLiab: e.target.value }))}
                      placeholder="400,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="year3Inventory">Inventory</Label>
                    <Input
                      id="year3Inventory"
                      value={formData.year3Inventory}
                      onChange={(e) => setFormData(prev => ({ ...prev, year3Inventory: e.target.value }))}
                      placeholder="250,000"
                    />
                  </div>
                </div>

                {/* Live Ratio Calculation */}
                {formData.year3Revenue && formData.year3Cogs && (
                  <div className="bg-green-50 p-3 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">Calculated Ratios</h4>
                    <div className="text-sm text-green-700 grid grid-cols-2 gap-2">
                      {Object.entries(calculateRatios()).map(([key, value]) => (
                        <div key={key}>
                          {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}: {value}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Analysis Configuration */}
            <Card>
              <CardHeader>
                <CardTitle>Investigation Focus</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Analysis Type *</Label>
                  <Select value={formData.analysisType} onValueChange={(value) => setFormData(prev => ({ ...prev, analysisType: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select analysis type" />
                    </SelectTrigger>
                    <SelectContent>
                      {ANALYSIS_TOOLS.map((tool) => (
                        <SelectItem key={tool.value} value={tool.value}>
                          <div className="flex items-center">
                            <tool.icon className="h-4 w-4 mr-2" />
                            {tool.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-base font-semibold">Areas of Investigation</Label>
                  <p className="text-sm text-gray-600 mb-3">Select areas where you suspect fraud:</p>
                  <div className="space-y-3">
                    {INVESTIGATION_AREAS.map((area) => (
                      <div key={area.id} className="flex items-start space-x-3">
                        <Checkbox
                          id={area.id}
                          checked={formData.selectedAreas.includes(area.id)}
                          onCheckedChange={(checked) => handleAreaChange(area.id, checked as boolean)}
                        />
                        <div className="grid gap-1.5 leading-none">
                          <Label htmlFor={area.id} className="font-medium">
                            {area.label}
                          </Label>
                          <p className="text-xs text-gray-600">
                            {area.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="specificConcerns">Specific Concerns</Label>
                  <Textarea
                    id="specificConcerns"
                    value={formData.specificConcerns}
                    onChange={(e) => setFormData(prev => ({ ...prev, specificConcerns: e.target.value }))}
                    placeholder="Describe any specific red flags, unusual patterns, or areas of concern you've identified..."
                    className="min-h-[80px]"
                  />
                </div>

                <Button onClick={generatePrompt} className="w-full bg-green-600 hover:bg-green-700">
                  Generate Investigation Prompt
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Generated Prompt */}
          <Card className="lg:sticky lg:top-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                {promptTitle || 'Generated Analysis Prompt'}
                {generatedPrompt && (
                  <Button
                    onClick={copyToClipboard}
                    size="sm"
                    variant="outline"
                    className="ml-auto"
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </Button>
                )}
              </CardTitle>
              <CardDescription>
                Copy this prompt and paste it into ChatGPT, Claude, or your preferred AI assistant
              </CardDescription>
            </CardHeader>
            <CardContent>
              {generatedPrompt ? (
                <div className="bg-gray-50 p-4 rounded-lg max-h-[600px] overflow-y-auto">
                  <pre className="text-sm whitespace-pre-wrap text-gray-800 font-mono">
                    {generatedPrompt}
                  </pre>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <Shield className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="mb-2">Configure your analysis and generate prompts for:</p>
                  <div className="text-sm space-y-1">
                    <div className="flex items-center justify-center">
                      <Calculator className="h-4 w-4 mr-2" />
                      <span>Ratio Analysis & Red Flag Detection</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <Search className="h-4 w-4 mr-2" />
                      <span>Investigation Questions & Evidence</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <FileText className="h-4 w-4 mr-2" />
                      <span>Forensic Planning & Procedures</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
