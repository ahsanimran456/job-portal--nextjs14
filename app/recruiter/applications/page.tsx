"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Briefcase, Users, Calendar, Plus, Search, Download, Star, Brain } from "lucide-react"

const sidebarItems = [
  { icon: <Briefcase className="h-5 w-5" />, label: "Dashboard", href: "/recruiter/dashboard" },
  { icon: <Plus className="h-5 w-5" />, label: "Create Jobs", href: "/recruiter/jobs/create" },
  { icon: <Briefcase className="h-5 w-5" />, label: "Manage Jobs", href: "/recruiter/jobs" },
  { icon: <Users className="h-5 w-5" />, label: "Applications", href: "/recruiter/applications", active: true },
  { icon: <Calendar className="h-5 w-5" />, label: "Interviews", href: "/recruiter/interviews" },
]

interface Application {
  id: string
  candidateName: string
  email: string
  jobTitle: string
  status: "pending" | "shortlisted" | "rejected"
  appliedDate: string
  resumeUrl: string
  aiScore: number
  skills: string[]
}

export default function Applications() {
  const [applications, setApplications] = useState<Application[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  useEffect(() => {
    // Mock data for applications with AI ranking
    const mockApplications: Application[] = [
      {
        id: "1",
        candidateName: "Sarah Johnson",
        email: "sarah.johnson@email.com",
        jobTitle: "Frontend Developer",
        status: "pending",
        appliedDate: "2024-01-15",
        resumeUrl: "/resume-sarah.pdf",
        aiScore: 92,
        skills: ["React", "TypeScript", "CSS", "JavaScript"],
      },
      {
        id: "2",
        candidateName: "Mike Chen",
        email: "mike.chen@email.com",
        jobTitle: "Backend Developer",
        status: "shortlisted",
        appliedDate: "2024-01-14",
        resumeUrl: "/resume-mike.pdf",
        aiScore: 88,
        skills: ["Node.js", "Python", "PostgreSQL", "AWS"],
      },
      {
        id: "3",
        candidateName: "Emily Davis",
        email: "emily.davis@email.com",
        jobTitle: "UI/UX Designer",
        status: "pending",
        appliedDate: "2024-01-13",
        resumeUrl: "/resume-emily.pdf",
        aiScore: 85,
        skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
      },
      {
        id: "4",
        candidateName: "Alex Rodriguez",
        email: "alex.rodriguez@email.com",
        jobTitle: "Full Stack Developer",
        status: "rejected",
        appliedDate: "2024-01-12",
        resumeUrl: "/resume-alex.pdf",
        aiScore: 76,
        skills: ["React", "Node.js", "MongoDB", "Express"],
      },
      {
        id: "5",
        candidateName: "Lisa Wang",
        email: "lisa.wang@email.com",
        jobTitle: "Product Manager",
        status: "shortlisted",
        appliedDate: "2024-01-11",
        resumeUrl: "/resume-lisa.pdf",
        aiScore: 94,
        skills: ["Product Strategy", "Agile", "Analytics", "Leadership"],
      },
    ]
    setApplications(mockApplications)
  }, [])

  const filteredApplications = applications
    .filter(
      (app) =>
        (statusFilter === "all" || app.status === statusFilter) &&
        (app.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
          app.email.toLowerCase().includes(searchTerm.toLowerCase())),
    )
    .sort((a, b) => b.aiScore - a.aiScore) // Sort by AI score (highest first)

  const updateStatus = (applicationId: string, newStatus: "pending" | "shortlisted" | "rejected") => {
    setApplications((prev) => prev.map((app) => (app.id === applicationId ? { ...app, status: newStatus } : app)))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "shortlisted":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-yellow-100 text-yellow-800"
    }
  }

  const getAIScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 80) return "text-blue-600"
    if (score >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <DashboardLayout sidebarItems={sidebarItems} title="Applications">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Applications</h1>
            <p className="text-gray-600">Manage candidate applications with AI-powered ranking</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="flex items-center">
              <Brain className="h-4 w-4 mr-1" />
              AI Ranked
            </Badge>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by candidate name, job title, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="shortlisted">Shortlisted</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            {filteredApplications.length === 0 ? (
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No applications found.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredApplications.map((application) => (
                  <div
                    key={application.id}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{application.candidateName}</h3>
                          <div className="flex items-center space-x-2">
                            <Star className={`h-4 w-4 ${getAIScoreColor(application.aiScore)}`} />
                            <span className={`text-sm font-medium ${getAIScoreColor(application.aiScore)}`}>
                              AI Score: {application.aiScore}%
                            </span>
                          </div>
                        </div>

                        <div className="text-sm text-gray-600 mb-2">
                          <p>{application.email}</p>
                          <p>
                            Applied for: <span className="font-medium">{application.jobTitle}</span>
                          </p>
                          <p>Applied: {new Date(application.appliedDate).toLocaleDateString()}</p>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-3">
                          {application.skills.map((skill, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center space-x-4">
                          <Badge className={getStatusColor(application.status)}>{application.status}</Badge>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Resume
                          </Button>
                        </div>
                      </div>

                      <div className="flex flex-col space-y-2 ml-4">
                        <Select
                          value={application.status}
                          onValueChange={(value: "pending" | "shortlisted" | "rejected") =>
                            updateStatus(application.id, value)
                          }
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="shortlisted">Shortlist</SelectItem>
                            <SelectItem value="rejected">Reject</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          Schedule Interview
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
