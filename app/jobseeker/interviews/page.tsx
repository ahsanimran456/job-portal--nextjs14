"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Search, Briefcase, FileText, Calendar, User, Clock, Video, MapPin, ExternalLink } from "lucide-react"

const sidebarItems = [
  { icon: <Search className="h-5 w-5" />, label: "Dashboard", href: "/jobseeker/dashboard" },
  { icon: <Briefcase className="h-5 w-5" />, label: "Job Listings", href: "/jobseeker/jobs" },
  { icon: <FileText className="h-5 w-5" />, label: "My Applications", href: "/jobseeker/applications" },
  { icon: <Calendar className="h-5 w-5" />, label: "Interview Calendar", href: "/jobseeker/interviews", active: true },
  { icon: <User className="h-5 w-5" />, label: "Profile & Resume", href: "/jobseeker/profile" },
]

interface Interview {
  id: string
  company: string
  jobTitle: string
  date: string
  time: string
  meetingLink: string
  notes: string
  status: "scheduled" | "completed" | "cancelled"
  type: "video" | "phone" | "in-person"
  recruiterName: string
  recruiterEmail: string
}

export default function InterviewCalendar() {
  const [interviews, setInterviews] = useState<Interview[]>([])

  useEffect(() => {
    // Mock interview data for job seeker
    const mockInterviews: Interview[] = [
      {
        id: "1",
        company: "TechCorp Inc.",
        jobTitle: "Frontend Developer",
        date: "2024-01-22",
        time: "14:00",
        meetingLink: "https://meet.google.com/abc-defg-hij",
        notes:
          "Technical interview focusing on React and TypeScript. Please prepare to discuss your portfolio projects.",
        status: "scheduled",
        type: "video",
        recruiterName: "John Smith",
        recruiterEmail: "john.smith@techcorp.com",
      },
      {
        id: "2",
        company: "Design Studio",
        jobTitle: "UI/UX Designer",
        date: "2024-01-23",
        time: "10:00",
        meetingLink: "https://zoom.us/j/123456789",
        notes: "Portfolio review and design process discussion. Please bring examples of your recent work.",
        status: "scheduled",
        type: "video",
        recruiterName: "Sarah Johnson",
        recruiterEmail: "sarah@designstudio.com",
      },
      {
        id: "3",
        company: "StartupXYZ",
        jobTitle: "Backend Developer",
        date: "2024-01-18",
        time: "15:00",
        meetingLink: "https://teams.microsoft.com/l/meetup-join/...",
        notes: "System architecture and scalability discussion went well. Waiting for final decision.",
        status: "completed",
        type: "video",
        recruiterName: "Mike Chen",
        recruiterEmail: "mike@startupxyz.com",
      },
    ]
    setInterviews(mockInterviews)
  }, [])

  const upcomingInterviews = interviews.filter((interview) => interview.status === "scheduled")
  const pastInterviews = interviews.filter((interview) => interview.status !== "scheduled")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-blue-100 text-blue-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="h-4 w-4" />
      case "phone":
        return <Clock className="h-4 w-4" />
      default:
        return <MapPin className="h-4 w-4" />
    }
  }

  const isToday = (dateString: string) => {
    const today = new Date().toDateString()
    const interviewDate = new Date(dateString).toDateString()
    return today === interviewDate
  }

  const isTomorrow = (dateString: string) => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const interviewDate = new Date(dateString).toDateString()
    return tomorrow.toDateString() === interviewDate
  }

  const formatDate = (dateString: string) => {
    if (isToday(dateString)) return "Today"
    if (isTomorrow(dateString)) return "Tomorrow"
    return new Date(dateString).toLocaleDateString()
  }

  return (
    <DashboardLayout sidebarItems={sidebarItems} title="Interview Calendar">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Interview Calendar</h1>
            <p className="text-gray-600">Your scheduled interviews and meeting details</p>
          </div>
        </div>

        {/* Upcoming Interviews */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              Upcoming Interviews ({upcomingInterviews.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingInterviews.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No upcoming interviews scheduled.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingInterviews.map((interview) => (
                  <div
                    key={interview.id}
                    className={`border rounded-lg p-6 hover:shadow-md transition-shadow ${
                      isToday(interview.date) ? "border-blue-300 bg-blue-50" : "border-gray-200"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{interview.company}</h3>
                          <Badge className={getStatusColor(interview.status)}>{interview.status}</Badge>
                          <div className="flex items-center text-sm text-gray-600">
                            {getTypeIcon(interview.type)}
                            <span className="ml-1 capitalize">{interview.type}</span>
                          </div>
                          {isToday(interview.date) && <Badge className="bg-orange-100 text-orange-800">Today</Badge>}
                        </div>

                        <div className="text-sm text-gray-600 mb-3">
                          <p className="font-medium text-gray-900">{interview.jobTitle}</p>
                          <p>
                            Interviewer: {interview.recruiterName} ({interview.recruiterEmail})
                          </p>
                        </div>

                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {formatDate(interview.date)}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {interview.time}
                          </div>
                        </div>

                        {interview.notes && (
                          <div className="bg-gray-50 p-3 rounded-lg mb-3">
                            <p className="text-sm text-gray-700">{interview.notes}</p>
                          </div>
                        )}

                        {interview.meetingLink && (
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              className="bg-blue-600 hover:bg-blue-700"
                              onClick={() => window.open(interview.meetingLink, "_blank")}
                            >
                              <ExternalLink className="h-4 w-4 mr-1" />
                              Join Meeting
                            </Button>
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

        {/* Past Interviews */}
        {pastInterviews.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                Past Interviews ({pastInterviews.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pastInterviews.map((interview) => (
                  <div key={interview.id} className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-700">{interview.company}</h3>
                          <Badge className={getStatusColor(interview.status)}>{interview.status}</Badge>
                          <div className="flex items-center text-sm text-gray-500">
                            {getTypeIcon(interview.type)}
                            <span className="ml-1 capitalize">{interview.type}</span>
                          </div>
                        </div>

                        <div className="text-sm text-gray-600 mb-2">
                          <p className="font-medium text-gray-700">{interview.jobTitle}</p>
                          <p>Interviewer: {interview.recruiterName}</p>
                        </div>

                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {new Date(interview.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {interview.time}
                          </div>
                        </div>

                        {interview.notes && (
                          <div className="bg-white p-3 rounded-lg border">
                            <p className="text-sm text-gray-600">{interview.notes}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
