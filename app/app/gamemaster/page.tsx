
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { Brain, Copy, ArrowLeft, CheckCircle } from 'lucide-react'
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
  { id: 'revenue_recognition', label: 'Revenue Recognition Tricks', description: 'Premature revenue recognition, channel stuffing' },
  { id: 'inventory_inflation', label: 'Inflating Inventory', description: 'Overvaluing or fictitious inventory' },
  { id: 'expense_capitalization', label: 'Capitalizing Expenses', description: 'Moving operating expenses to balance sheet' },
  { id: 'debt_hiding', label: 'Hiding Debt', description: 'Off-balance sheet financing, related party transactions' },
  { id: 'cash_reclassification', label: 'Cash Flow Reclassification', description: 'Moving items between cash flow categories' },
  { id: 'round_tripping', label: 'Round-tripping/Fake Sales', description: 'Circular transactions with no economic substance' }
]

const FORENSIC_TACTICS = [
  { value: 'ratio_analysis', label: 'Financial Ratio Analysis' },
  { value: 'trend_analysis', label: 'Trend Analysis' },
  { value: 'journal_entry_testing', label: 'Journal Entry Testing' },
  { value: 'revenue_analytics', label: 'Revenue Analytics' },
  { value: 'expense_analysis', label: 'Expense Analysis' },
  { value: 'cash_flow_analysis', label: 'Cash Flow Analysis' }
]

export default function GamemasterPage() {
  const [formData, setFormData] = useState({
    industry: '',
    companyName: '',
    tool: '',
    selectedFraudTactics: [] as string[],
    forensicTactic: '',
    additionalContext: ''
  })
  const [generatedPrompt, setGeneratedPrompt] = useState('')
  const { toast } = useToast()

  const handleFraudTacticChange = (tacticId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        selectedFraudTactics: [...prev.selectedFraudTactics, tacticId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        selectedFraudTactics: prev.selectedFraudTactics.filter(id => id !== tacticId)
      }))
    }
  }

  const generatePrompt = () => {
    if (!formData.industry || !formData.companyName || !formData.tool) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      })
      return
    }

    let prompt = ''

    if (formData.tool === 'base_scenario') {
      prompt = `You are an expert financial educator creating a realistic financial fraud war game scenario. Generate a comprehensive 2-year financial statement base case for the following company:

COMPANY DETAILS:
- Company Name: ${formData.companyName}
- Industry: ${INDUSTRIES.find(i => i.value === formData.industry)?.label}
- Context: ${formData.additionalContext || 'Standard industry operations'}

REQUIREMENTS:
1. Create realistic Year 1 and Year 2 financial statements including:
   - Income Statement (Revenue, COGS, Operating Expenses, Net Income)
   - Balance Sheet (Assets, Liabilities, Equity)
   - Cash Flow Statement (Operating, Investing, Financing)

2. Ensure the numbers are:
   - Realistic for the industry
   - Internally consistent between statements
   - Show reasonable growth patterns
   - Include industry-appropriate line items

3. Provide brief narrative explaining:
   - Company's business model
   - Key performance drivers
   - Market conditions
   - Normal seasonal patterns (if applicable)

4. Include benchmark ratios typical for this industry:
   - Gross margin %
   - Net profit margin %
   - Current ratio
   - Inventory turnover days
   - Accounts receivable days

Make the scenario engaging but realistic for educational purposes. The statements should be complex enough to hide potential fraud but simple enough for students to analyze.`

    } else if (formData.tool === 'evidence_packet') {
      const selectedTacticNames = formData.selectedFraudTactics.map(id => 
        FRAUD_TACTICS.find(t => t.id === id)?.label
      ).filter(Boolean)

      prompt = `You are creating an evidence packet for a financial fraud war game. The Fraud Team has implemented the following tactics in their Year 3 statements:

FRAUD TACTICS USED:
${selectedTacticNames.map(name => `- ${name}`).join('\n')}

COMPANY CONTEXT:
- Company: ${formData.companyName}
- Industry: ${INDUSTRIES.find(i => i.value === formData.industry)?.label}
- Additional Context: ${formData.additionalContext || 'Standard operations'}

CREATE AN EVIDENCE PACKET WITH:

1. SUPPORTING EVIDENCE (80% of total evidence):
   - Documents that make the fraud look legitimate
   - Business justifications for unusual numbers
   - Market conditions that could explain changes
   - Internal memos supporting management decisions
   - Contracts, agreements, or correspondence
   - Industry reports supporting company claims

2. SUSPICIOUS EVIDENCE (20-30% of total evidence):
   - Subtle red flags that hint at the fraud tactics used
   - Inconsistencies that a careful auditor might notice
   - Documents with minor discrepancies
   - Timing issues or unusual transaction patterns

3. EVIDENCE FORMAT:
   - Brief description of each document
   - Key excerpts or data points
   - Source and date of evidence
   - Relevance to financial statements

Make the evidence realistic and detailed enough to support team discussions during the game rounds. The suspicious evidence should be discoverable but not obvious.`

    } else if (formData.tool === 'forensic_evidence') {
      prompt = `You are generating additional forensic evidence for a financial fraud war game. The Audit Team has chosen to investigate using: ${FORENSIC_TACTICS.find(t => t.value === formData.forensicTactic)?.label}

INVESTIGATION CONTEXT:
- Company: ${formData.companyName}
- Industry: ${INDUSTRIES.find(i => i.value === formData.industry)?.label}
- Forensic Method: ${FORENSIC_TACTICS.find(t => t.value === formData.forensicTactic)?.label}
- Additional Context: ${formData.additionalContext || 'Standard investigation'}

GENERATE FORENSIC EVIDENCE THAT:

1. RESPONDS TO THE CHOSEN INVESTIGATION METHOD:
   - Provide data and documents relevant to their chosen approach
   - Include both supporting and contradictory evidence
   - Make findings realistic for the investigation type

2. ADVANCES THE INVESTIGATION:
   - Reveal some new information that helps narrow down potential fraud
   - Provide leads for further investigation
   - Include technical details appropriate to the method

3. MAINTAINS GAME BALANCE:
   - Don't make fraud obvious or completely hidden
   - Provide enough evidence for good team discussion
   - Include both helpful and potentially misleading information

4. EVIDENCE SHOULD INCLUDE:
   - Specific data points or calculations
   - Document excerpts or summaries  
   - Timeline of relevant events
   - Comparison to industry benchmarks or prior periods
   - Technical analysis appropriate to the forensic method

Format the evidence as realistic investigation findings that could be discovered through the chosen forensic approach.`
    }

    setGeneratedPrompt(prompt)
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
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center">
            <Brain className="h-8 w-8 text-purple-600 mr-3" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Gamemaster Tools</h1>
              <p className="text-purple-600">Generate AI prompts for game setup and evidence creation</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <Card>
            <CardHeader>
              <CardTitle>Generate AI Prompt</CardTitle>
              <CardDescription>
                Fill out the form to generate a tailored prompt for your AI assistant
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Basic Info */}
              <div className="space-y-4">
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

                <div>
                  <Label>Tool Type *</Label>
                  <Select value={formData.tool} onValueChange={(value) => setFormData(prev => ({ ...prev, tool: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select tool" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="base_scenario">Base Scenario Generator</SelectItem>
                      <SelectItem value="evidence_packet">Evidence Packet Generator</SelectItem>
                      <SelectItem value="forensic_evidence">Forensic Evidence Generator</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Conditional Fields */}
              {formData.tool === 'evidence_packet' && (
                <div>
                  <Label className="text-base font-semibold">Fraud Tactics Used by Fraud Team</Label>
                  <p className="text-sm text-gray-600 mb-3">Select the tactics the Fraud Team implemented:</p>
                  <div className="space-y-3">
                    {FRAUD_TACTICS.map((tactic) => (
                      <div key={tactic.id} className="flex items-start space-x-3">
                        <Checkbox
                          id={tactic.id}
                          checked={formData.selectedFraudTactics.includes(tactic.id)}
                          onCheckedChange={(checked) => handleFraudTacticChange(tactic.id, checked as boolean)}
                        />
                        <div className="grid gap-1.5 leading-none">
                          <Label htmlFor={tactic.id} className="font-medium">
                            {tactic.label}
                          </Label>
                          <p className="text-xs text-gray-600">
                            {tactic.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.tool === 'forensic_evidence' && (
                <div>
                  <Label>Audit Team's Chosen Forensic Tactic</Label>
                  <Select value={formData.forensicTactic} onValueChange={(value) => setFormData(prev => ({ ...prev, forensicTactic: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select forensic approach" />
                    </SelectTrigger>
                    <SelectContent>
                      {FORENSIC_TACTICS.map((tactic) => (
                        <SelectItem key={tactic.value} value={tactic.value}>
                          {tactic.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div>
                <Label htmlFor="context">Additional Context (Optional)</Label>
                <Textarea
                  id="context"
                  value={formData.additionalContext}
                  onChange={(e) => setFormData(prev => ({ ...prev, additionalContext: e.target.value }))}
                  placeholder="Any additional context or specific requirements..."
                  className="min-h-[80px]"
                />
              </div>

              <Button onClick={generatePrompt} className="w-full bg-purple-600 hover:bg-purple-700">
                Generate AI Prompt
              </Button>
            </CardContent>
          </Card>

          {/* Generated Prompt */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                Generated Prompt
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
                <div className="bg-gray-50 p-4 rounded-lg">
                  <pre className="text-sm whitespace-pre-wrap text-gray-800 font-mono">
                    {generatedPrompt}
                  </pre>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <Brain className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Fill out the form and click "Generate AI Prompt" to see your customized prompt here.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
