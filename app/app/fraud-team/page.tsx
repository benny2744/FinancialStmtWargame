
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { Users, Copy, ArrowLeft, DollarSign } from 'lucide-react'
import Link from 'next/link'
import { useToast } from '@/hooks/use-toast'

const INDUSTRIES = [
  { value: 'retail', label: 'Retail' },
  { value: 'hospitality', label: 'Hospitality' },
  { value: 'app_software', label: 'App/Software' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'electronics', label: 'Electronics' }
]

const FRAUD_TACTICS = [
  { 
    id: 'revenue_recognition', 
    label: 'Revenue Recognition Tricks', 
    description: 'Premature revenue recognition, channel stuffing, bill-and-hold',
    impact: 'Increases revenue and net income'
  },
  { 
    id: 'inventory_inflation', 
    label: 'Inflating Inventory', 
    description: 'Overvaluing inventory, creating fictitious inventory',
    impact: 'Reduces COGS, increases assets and net income'
  },
  { 
    id: 'expense_capitalization', 
    label: 'Capitalizing Expenses', 
    description: 'Moving operating expenses to balance sheet as assets',
    impact: 'Reduces expenses, increases assets and net income'
  },
  { 
    id: 'debt_hiding', 
    label: 'Hiding Debt', 
    description: 'Off-balance sheet financing, related party transactions',
    impact: 'Improves debt ratios and apparent financial health'
  },
  { 
    id: 'cash_reclassification', 
    label: 'Cash Flow Reclassification', 
    description: 'Moving items between operating, investing, and financing activities',
    impact: 'Improves operating cash flow appearance'
  },
  { 
    id: 'round_tripping', 
    label: 'Round-tripping/Fake Sales', 
    description: 'Circular transactions with no economic substance',
    impact: 'Artificially inflates revenue and activity'
  }
]

export default function FraudTeamPage() {
  const [formData, setFormData] = useState({
    companyName: '',
    industry: '',
    // Year 2 Base Financial Data
    year2Revenue: '',
    year2Cogs: '',
    year2OpEx: '',
    year2NetIncome: '',
    year2TotalAssets: '',
    year2TotalLiab: '',
    year2Equity: '',
    year2OperatingCF: '',
    year2Inventory: '',
    year2AR: '',
    // Fraud Strategy
    selectedTactics: [] as string[],
    businessContext: '',
    targetMetrics: ''
  })
  const [generatedPrompt, setGeneratedPrompt] = useState('')
  const [promptType, setPromptType] = useState<'manipulation' | 'defense'>('manipulation')
  const { toast } = useToast()

  const handleTacticChange = (tacticId: string, checked: boolean) => {
    if (checked) {
      if (formData.selectedTactics.length >= 3) {
        toast({
          title: "Maximum Reached",
          description: "You can select up to 3 fraud tactics",
          variant: "destructive"
        })
        return
      }
      setFormData(prev => ({
        ...prev,
        selectedTactics: [...prev.selectedTactics, tacticId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        selectedTactics: prev.selectedTactics.filter(id => id !== tacticId)
      }))
    }
  }

  const generateManipulationPrompt = () => {
    const selectedTacticDetails = formData.selectedTactics.map(id => 
      FRAUD_TACTICS.find(t => t.id === id)
    ).filter(Boolean)

    return `You are a financial expert helping create educational fraud scenarios. Using the base Year 2 financial statements provided, create manipulated Year 3 statements that implement the selected fraud tactics while maintaining realistic appearances.

BASE YEAR 2 FINANCIAL DATA:
Company: ${formData.companyName}
Industry: ${INDUSTRIES.find(i => i.value === formData.industry)?.label}

Income Statement (Year 2):
- Revenue: $${formData.year2Revenue || '[Enter amount]'}
- Cost of Goods Sold: $${formData.year2Cogs || '[Enter amount]'}
- Operating Expenses: $${formData.year2OpEx || '[Enter amount]'}
- Net Income: $${formData.year2NetIncome || '[Enter amount]'}

Balance Sheet (Year 2):
- Total Assets: $${formData.year2TotalAssets || '[Enter amount]'}
- Total Liabilities: $${formData.year2TotalLiab || '[Enter amount]'}
- Total Equity: $${formData.year2Equity || '[Enter amount]'}
- Inventory: $${formData.year2Inventory || '[Enter amount]'}
- Accounts Receivable: $${formData.year2AR || '[Enter amount]'}

Cash Flow Statement (Year 2):
- Operating Cash Flow: $${formData.year2OperatingCF || '[Enter amount]'}

FRAUD TACTICS TO IMPLEMENT:
${selectedTacticDetails.map(tactic => `
• ${tactic?.label}
  Description: ${tactic?.description}
  Financial Impact: ${tactic?.impact}
`).join('')}

BUSINESS CONTEXT:
${formData.businessContext || 'Standard business operations with typical growth expectations'}

TARGET METRICS/GOALS:
${formData.targetMetrics || 'Improve overall financial appearance and key ratios'}

REQUIREMENTS FOR YEAR 3 STATEMENTS:

1. CREATE MANIPULATED FINANCIAL STATEMENTS:
   - Show realistic year-over-year growth that incorporates the fraud
   - Ensure all three statements remain internally consistent
   - Make the fraud sophisticated but not obvious
   - Include detailed line items that support the fraud tactics

2. IMPLEMENTATION DETAILS:
   - Specify exactly how each fraud tactic affects the numbers
   - Show the accounting entries or adjustments made
   - Explain the timing and methodology of each manipulation
   - Ensure the fraud creates the desired financial improvements

3. MAINTAIN REALISM:
   - Keep ratios within believable ranges for the industry
   - Create supporting operational narrative for the changes
   - Avoid red flags that would be immediately obvious
   - Balance the fraud impact across multiple areas

4. PROVIDE SUPPORTING CALCULATIONS:
   - Show key financial ratios for Year 3
   - Compare to Year 2 to highlight improvements
   - Include any complex calculations needed for the fraud schemes

Make the manipulation educational but sophisticated enough to challenge the audit team's analysis skills.`
  }

  const generateDefensePrompt = () => {
    const selectedTacticDetails = formData.selectedTactics.map(id => 
      FRAUD_TACTICS.find(t => t.id === id)
    ).filter(Boolean)

    return `You are helping a fraud team prepare defense strategies for a financial fraud war game. The team has implemented the following fraud tactics and needs strong business justifications and defense arguments for when the audit team questions unusual financial results.

COMPANY CONTEXT:
- Company: ${formData.companyName}
- Industry: ${INDUSTRIES.find(i => i.value === formData.industry)?.label}
- Business Context: ${formData.businessContext || 'Standard operations'}

IMPLEMENTED FRAUD TACTICS:
${selectedTacticDetails.map(tactic => `
• ${tactic?.label}
  What we did: ${tactic?.description}
  Financial impact: ${tactic?.impact}
`).join('')}

TARGET METRICS ACHIEVED:
${formData.targetMetrics || 'Improved financial performance and ratios'}

CREATE COMPREHENSIVE DEFENSE STRATEGIES:

1. BUSINESS JUSTIFICATIONS:
   - Legitimate business reasons for each unusual change
   - Market conditions that support the financial improvements
   - Strategic initiatives that explain the results
   - Industry trends that justify the performance

2. SPECIFIC RESPONSE SCRIPTS:
   - Prepared answers for likely audit questions
   - Supporting evidence and documentation references
   - Technical explanations using proper accounting terminology
   - Deflection techniques to redirect attention

3. COUNTER-QUESTIONS:
   - Questions to ask the audit team to challenge their assumptions
   - Ways to turn scrutiny back on their analysis methods
   - Questions about industry knowledge and benchmarks

4. SUPPORTING NARRATIVE:
   - Operational stories that explain financial changes
   - Management decisions and strategic rationale
   - Customer, supplier, or market developments
   - Technology or process improvements

5. DOCUMENTATION REFERENCES:
   - Types of supporting documents that would exist
   - Internal communications and meeting minutes
   - Contracts, agreements, or external confirmations
   - Board resolutions or management approvals

6. RISK MITIGATION:
   - Identify the weakest points in your fraud schemes
   - Prepare stronger defenses for high-risk areas
   - Alternative explanations for suspicious patterns
   - Ways to shift focus to less problematic areas

Make the defense strategies compelling and business-focused while maintaining plausible deniability. The goal is to make the fraud appear as legitimate business results.`
  }

  const generatePrompt = (type: 'manipulation' | 'defense') => {
    if (!formData.companyName || !formData.industry || formData.selectedTactics.length === 0) {
      toast({
        title: "Missing Information",
        description: "Please fill in company name, industry, and select at least one fraud tactic",
        variant: "destructive"
      })
      return
    }

    if (formData.selectedTactics.length < 2) {
      toast({
        title: "Need More Tactics",
        description: "Please select 2-3 fraud tactics for a realistic scenario",
        variant: "destructive"
      })
      return
    }

    const prompt = type === 'manipulation' ? generateManipulationPrompt() : generateDefensePrompt()
    setGeneratedPrompt(prompt)
    setPromptType(type)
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white">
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
            <Users className="h-8 w-8 text-red-600 mr-3" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Fraud Team Tools</h1>
              <p className="text-red-600">Generate AI prompts for statement manipulation and defense strategies</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="space-y-6">
            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <DollarSign className="h-5 w-5 mr-2" />
                  Company Information
                </CardTitle>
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
              </CardContent>
            </Card>

            {/* Financial Data */}
            <Card>
              <CardHeader>
                <CardTitle>Year 2 Base Financial Data</CardTitle>
                <CardDescription>Enter the baseline financial figures provided by the Gamemaster</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="year2Revenue">Revenue</Label>
                    <Input
                      id="year2Revenue"
                      value={formData.year2Revenue}
                      onChange={(e) => setFormData(prev => ({ ...prev, year2Revenue: e.target.value }))}
                      placeholder="1,000,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="year2Cogs">Cost of Goods Sold</Label>
                    <Input
                      id="year2Cogs"
                      value={formData.year2Cogs}
                      onChange={(e) => setFormData(prev => ({ ...prev, year2Cogs: e.target.value }))}
                      placeholder="600,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="year2OpEx">Operating Expenses</Label>
                    <Input
                      id="year2OpEx"
                      value={formData.year2OpEx}
                      onChange={(e) => setFormData(prev => ({ ...prev, year2OpEx: e.target.value }))}
                      placeholder="300,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="year2NetIncome">Net Income</Label>
                    <Input
                      id="year2NetIncome"
                      value={formData.year2NetIncome}
                      onChange={(e) => setFormData(prev => ({ ...prev, year2NetIncome: e.target.value }))}
                      placeholder="100,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="year2TotalAssets">Total Assets</Label>
                    <Input
                      id="year2TotalAssets"
                      value={formData.year2TotalAssets}
                      onChange={(e) => setFormData(prev => ({ ...prev, year2TotalAssets: e.target.value }))}
                      placeholder="2,000,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="year2TotalLiab">Total Liabilities</Label>
                    <Input
                      id="year2TotalLiab"
                      value={formData.year2TotalLiab}
                      onChange={(e) => setFormData(prev => ({ ...prev, year2TotalLiab: e.target.value }))}
                      placeholder="800,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="year2Inventory">Inventory</Label>
                    <Input
                      id="year2Inventory"
                      value={formData.year2Inventory}
                      onChange={(e) => setFormData(prev => ({ ...prev, year2Inventory: e.target.value }))}
                      placeholder="200,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="year2AR">Accounts Receivable</Label>
                    <Input
                      id="year2AR"
                      value={formData.year2AR}
                      onChange={(e) => setFormData(prev => ({ ...prev, year2AR: e.target.value }))}
                      placeholder="150,000"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Fraud Strategy */}
            <Card>
              <CardHeader>
                <CardTitle>Fraud Strategy</CardTitle>
                <CardDescription>Select 2-3 fraud tactics to implement</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-base font-semibold">
                    Fraud Tactics * (Select 2-3)
                  </Label>
                  <div className="text-sm text-gray-600 mb-3">
                    Selected: {formData.selectedTactics.length}/3
                  </div>
                  <div className="space-y-4">
                    {FRAUD_TACTICS.map((tactic) => (
                      <div key={tactic.id} className="border rounded-lg p-3">
                        <div className="flex items-start space-x-3">
                          <Checkbox
                            id={tactic.id}
                            checked={formData.selectedTactics.includes(tactic.id)}
                            onCheckedChange={(checked) => handleTacticChange(tactic.id, checked as boolean)}
                          />
                          <div className="grid gap-1.5 leading-none">
                            <Label htmlFor={tactic.id} className="font-medium">
                              {tactic.label}
                            </Label>
                            <p className="text-xs text-gray-600">
                              {tactic.description}
                            </p>
                            <p className="text-xs text-blue-600 font-medium">
                              Impact: {tactic.impact}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="businessContext">Business Context</Label>
                  <Textarea
                    id="businessContext"
                    value={formData.businessContext}
                    onChange={(e) => setFormData(prev => ({ ...prev, businessContext: e.target.value }))}
                    placeholder="Describe the business situation, market conditions, or strategic initiatives that could justify changes..."
                    className="min-h-[80px]"
                  />
                </div>

                <div>
                  <Label htmlFor="targetMetrics">Target Improvements</Label>
                  <Textarea
                    id="targetMetrics"
                    value={formData.targetMetrics}
                    onChange={(e) => setFormData(prev => ({ ...prev, targetMetrics: e.target.value }))}
                    placeholder="What financial metrics or ratios do you want to improve? What story do you want to tell?"
                    className="min-h-[80px]"
                  />
                </div>

                <div className="flex gap-3">
                  <Button 
                    onClick={() => generatePrompt('manipulation')} 
                    className="flex-1 bg-red-600 hover:bg-red-700"
                  >
                    Generate Manipulation Prompt
                  </Button>
                  <Button 
                    onClick={() => generatePrompt('defense')} 
                    variant="outline"
                    className="flex-1 border-red-600 text-red-600 hover:bg-red-50"
                  >
                    Generate Defense Prompt
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Generated Prompt */}
          <Card className="lg:sticky lg:top-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                Generated {promptType === 'manipulation' ? 'Manipulation' : 'Defense'} Prompt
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
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="mb-2">Select your fraud tactics and generate prompts for:</p>
                  <div className="text-sm">
                    <p>• <strong>Manipulation:</strong> Create Year 3 financial statements</p>
                    <p>• <strong>Defense:</strong> Prepare business justifications</p>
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
