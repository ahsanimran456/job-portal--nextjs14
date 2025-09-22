"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Briefcase, FileText, Calendar, User, Clock, Building } from "lucide-react"

const sidebarItems = [
  { icon: <Search className="h-5 w-5" />, label: "Dashboard", href: "/jobseeker/dashboard" },
  { icon: <Briefcase className="h-5 w-5" />, label: "Job Listings", href: "/jobseeker/jobs" },
  { icon: <FileText className="h-5 w-5" />, label: "My Applications", href: "/jobseeker/applications", active: true },
  { icon: <Calendar className="h-5 w-5" />, label: "Interview Calendar", href: "/jobseeker/interviews" },
  { icon: <User className="h-5 w-5" />, label: "Profile & Resume", href: "/jobseeker/profile" },
]

interface Application {
  id: string
  jobTitle: string
  company: string
  appliedDate: string
  status: "pending" | "shortlisted" | "rejected" | "interview_scheduled"
  interviewDate?: string
  recruiterResponse?: string
}

export default function MyApplications() {
  const [applications, setApplications] = useState<Application[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    // Mock application data
    const mockApplications: Application[] = [
      {
        id: "1",
        jobTitle: "Senior Frontend Developer",
        company: "TechCorp Inc.",
        appliedDate: "2024-01-15",
        status: "interview_scheduled",
        interviewDate: "2024-01-22",
        recruiterResponse: "We're impressed with your portfolio. Interview scheduled for next week.",
      },
      {
        id: "2",
        jobTitle: "UI/UX Designer",
        company: "Design Studio",
        appliedDate: "2024-01-14",
        status: "shortlisted",
        recruiterResponse: "Your application has been shortlisted. We'll be in touch soon.",
      },
      {
        id: "3",
        jobTitle: "Backend Developer",
        company: "StartupXYZ",
        appliedDate: "2024-01-13",
        status: "pending",
      },
      {
        id: "4",
        jobTitle: "Full Stack Developer",
        company: "Innovation Labs",
        appliedDate: "2024-01-12",
        status: "rejected",
        recruiterResponse: "Thank you for your interest. We've decided to move forward with other candidates.",
      },
      {
        id: "5",
        jobTitle: "Product Manager",
        company: "Growth Co.",
        appliedDate: "2024-01-11",
        status: "pending",
      },
    ]
    setApplications(mockApplications)
  }, [])

  const filteredApplications = applications.filter(
    (app) =>
      app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.company.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "interview_scheduled":
        return "bg-blue-100 text-blue-800"
      case "shortlisted":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-yellow-100 text-yellow-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "interview_scheduled":
        return "Interview Scheduled"
      case "shortlisted":
        return "Shortlisted"
      case "rejected":
        return "Rejected"
      default:
        return "Pending"
    }
  }

  return (
    <DashboardLayout sidebarItems={sidebarItems} title="My Applications">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
            <p className="text-gray-600">Track your job application status</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search applications by job title or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent>
            {filteredApplications.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No applications found.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredApplications.map((application) => (
                  <div
                    key={application.id}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{application.jobTitle}</h3>
                          <Badge className={getStatusColor(application.status)}>
                            {getStatusText(application.status)}
                          </Badge>
                        </div>

                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center">
                            <Building className="h-4 w-4 mr-1" />
                            {application.company}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            Applied: {new Date(application.appliedDate).toLocaleDateString()}
                          </div>
                        </div>

                        {application.interviewDate && (
                          <div className="flex items-center text-sm text-blue-600 mb-2">
                            <Calendar className="h-4 w-4 mr-1" />
                            Interview: {new Date(application.interviewDate).toLocaleDateString()}
                          </div>
                        )}

                        {application.recruiterResponse && (
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <p className="text-sm text-gray-700">
                              <strong>Recruiter Response:</strong> {application.recruiterResponse}
                            </p>
                          </div>
                        )}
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
