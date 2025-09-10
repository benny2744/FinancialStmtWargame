
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Brain, Shield, Users, Eye } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Brain className="h-12 w-12 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">Financial Fraud War Game</h1>
          </div>
          <h2 className="text-2xl text-blue-600 font-semibold mb-4">AI Prompt Generator</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Generate tailored AI prompts to assist each role in the educational financial fraud detection game. 
            Choose your role and get specific prompts for ChatGPT, Claude, or other AI assistants.
          </p>
        </div>

        {/* Game Overview */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Eye className="h-6 w-6 mr-2 text-blue-600" />
              How the War Game Works
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <h4 className="font-semibold text-blue-600 mb-2">Step 1-2: Setup</h4>
                <p>Gamemaster generates base financial statements, Fraud Team manipulates Year 3 data</p>
              </div>
              <div>
                <h4 className="font-semibold text-blue-600 mb-2">Step 3-4: Evidence</h4>
                <p>Gamemaster creates evidence packets, teams prepare for investigation rounds</p>
              </div>
              <div>
                <h4 className="font-semibold text-blue-600 mb-2">Step 5-8: Challenge</h4>
                <p>Live Q&A rounds with additional evidence and final scoring</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Role Selection */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Brain className="h-12 w-12 text-purple-600" />
              </div>
              <CardTitle className="text-purple-600">Gamemaster</CardTitle>
              <CardDescription>
                Generate scenarios, evidence packets, and forensic evidence for the game
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Link href="/gamemaster">
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  Generate GM Prompts
                </Button>
              </Link>
              <div className="mt-4 text-xs text-gray-500">
                Tools: Base scenarios • Evidence packets • Forensic evidence
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Users className="h-12 w-12 text-red-600" />
              </div>
              <CardTitle className="text-red-600">Fraud Team</CardTitle>
              <CardDescription>
                Create manipulated statements and prepare defense strategies
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Link href="/fraud-team">
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  Generate Fraud Prompts
                </Button>
              </Link>
              <div className="mt-4 text-xs text-gray-500">
                Tools: Statement manipulation • Defense arguments • Business justifications
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Shield className="h-12 w-12 text-green-600" />
              </div>
              <CardTitle className="text-green-600">Audit Team</CardTitle>
              <CardDescription>
                Analyze ratios, plan investigations, and generate forensic questions
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Link href="/audit-team">
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  Generate Audit Prompts
                </Button>
              </Link>
              <div className="mt-4 text-xs text-gray-500">
                Tools: Ratio analysis • Investigation questions • Forensic planning
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-sm text-gray-500">
          <p>Educational tool for financial fraud detection training • Generate AI prompts for enhanced learning</p>
        </div>
      </div>
    </div>
  )
}
