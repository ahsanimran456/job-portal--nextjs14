"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Briefcase, Users, Calendar, Plus, Search, Edit, Trash2, Clock, Video, MapPin } from "lucide-react"

const sidebarItems = [
  { icon: <Briefcase className="h-5 w-5" />, label: "Dashboard", href: "/recruiter/dashboard" },
  { icon: <Plus className="h-5 w-5" />, label: "Create Jobs", href: "/recruiter/jobs/create" },
  { icon: <Briefcase className="h-5 w-5" />, label: "Manage Jobs", href: "/recruiter/jobs" },
  { icon: <Users className="h-5 w-5" />, label: "Applications", href: "/recruiter/applications" },
  { icon: <Calendar className="h-5 w-5" />, label: "Interviews", href: "/recruiter/interviews", active: true },
]

interface Interview {
  id: string
  candidateName: string
  candidateEmail: string
  jobTitle: string
  date: string
  time: string
  meetingLink: string
  notes: string
  status: "scheduled" | "completed" | "cancelled"
  type: "video" | "phone" | "in-person"
}

export default function InterviewManagement() {
  const [interviews, setInterviews] = useState<Interview[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingInterview, setEditingInterview] = useState<Interview | null>(null)

  useEffect(() => {
    // Mock interview data
    const mockInterviews: Interview[] = [
      {
        id: "1",
        candidateName: "Sarah Johnson",
        candidateEmail: "sarah.johnson@email.com",
        jobTitle: "Frontend Developer",
        date: "2024-01-22",
        time: "14:00",
        meetingLink: "https://meet.google.com/abc-defg-hij",
        notes: "Technical interview focusing on React and TypeScript",
        status: "scheduled",
        type: "video",
      },
      {
        id: "2",
        candidateName: "Mike Chen",
        candidateEmail: "mike.chen@email.com",
        jobTitle: "Backend Developer",
        date: "2024-01-23",
        time: "10:00",
        meetingLink: "https://zoom.us/j/123456789",
        notes: "System design and database architecture discussion",
        status: "scheduled",
        type: "video",
      },
      {
        id: "3",
        candidateName: "Lisa Wang",
        candidateEmail: "lisa.wang@email.com",
        jobTitle: "Product Manager",
        date: "2024-01-20",
        time: "15:00",
        meetingLink: "https://teams.microsoft.com/l/meetup-join/...",
        notes: "Product strategy and leadership experience",
        status: "completed",
        type: "video",
      },
    ]
    setInterviews(mockInterviews)
  }, [])

  const filteredInterviews = interviews.filter(
    (interview) =>
      interview.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      interview.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    const interviewData: Interview = {
      id: editingInterview?.id || Date.now().toString(),
      candidateName: formData.get("candidateName") as string,
      candidateEmail: formData.get("candidateEmail") as string,
      jobTitle: formData.get("jobTitle") as string,
      date: formData.get("date") as string,
      time: formData.get("time") as string,
      meetingLink: formData.get("meetingLink") as string,
      notes: formData.get("notes") as string,
      status: "scheduled",
      type: formData.get("type") as "video" | "phone" | "in-person",
    }

    if (editingInterview) {
      setInterviews((prev) =>
        prev.map((interview) => (interview.id === editingInterview.id ? interviewData : interview)),
      )
    } else {
      setInterviews((prev) => [...prev, interviewData])
    }

    setIsDialogOpen(false)
    setEditingInterview(null)
  }

  const deleteInterview = (interviewId: string) => {
    setInterviews((prev) => prev.filter((interview) => interview.id !== interviewId))
  }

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

  return (
    <DashboardLayout sidebarItems={sidebarItems} title="Interview Management">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Interview Management</h1>
            <p className="text-gray-600">Schedule and manage candidate interviews</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Schedule Interview
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingInterview ? "Edit Interview" : "Schedule New Interview"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="candidateName">Candidate Name *</Label>
                    <Input
                      id="candidateName"
                      name="candidateName"
                      defaultValue={editingInterview?.candidateName}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="candidateEmail">Candidate Email *</Label>
                    <Input
                      id="candidateEmail"
                      name="candidateEmail"
                      type="email"
                      defaultValue={editingInterview?.candidateEmail}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="jobTitle">Job Title *</Label>
                  <Input id="jobTitle" name="jobTitle" defaultValue={editingInterview?.jobTitle} required />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date *</Label>
                    <Input id="date" name="date" type="date" defaultValue={editingInterview?.date} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time *</Label>
                    <Input id="time" name="time" type="time" defaultValue={editingInterview?.time} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Interview Type *</Label>
                    <Select name="type" defaultValue={editingInterview?.type || "video"}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="video">Video Call</SelectItem>
                        <SelectItem value="phone">Phone Call</SelectItem>
                        <SelectItem value="in-person">In Person</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="meetingLink">Meeting Link</Label>
                  <Input
                    id="meetingLink"
                    name="meetingLink"
                    placeholder="https://meet.google.com/..."
                    defaultValue={editingInterview?.meetingLink}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    placeholder="Interview agenda, topics to cover..."
                    defaultValue={editingInterview?.notes}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                    {editingInterview ? "Update Interview" : "Schedule Interview"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsDialogOpen(false)
                      setEditingInterview(null)
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search interviews by candidate name or job title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent>
            {filteredInterviews.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No interviews scheduled.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredInterviews.map((interview) => (
                  <div
                    key={interview.id}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{interview.candidateName}</h3>
                          <Badge className={getStatusColor(interview.status)}>{interview.status}</Badge>
                          <div className="flex items-center text-sm text-gray-600">
                            {getTypeIcon(interview.type)}
                            <span className="ml-1 capitalize">{interview.type}</span>
                          </div>
                        </div>

                        <div className="text-sm text-gray-600 mb-2">
                          <p>
                            Position: <span className="font-medium">{interview.jobTitle}</span>
                          </p>
                          <p>Email: {interview.candidateEmail}</p>
                        </div>

                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {new Date(interview.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {interview.time}
                          </div>
                        </div>

                        {interview.meetingLink && (
                          <div className="mb-2">
                            <a
                              href={interview.meetingLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-800 text-sm"
                            >
                              Join Meeting →
                            </a>
                          </div>
                        )}

                        {interview.notes && (
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <p className="text-sm text-gray-700">{interview.notes}</p>
                          </div>
                        )}
                      </div>

                      <div className="flex space-x-2 ml-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setEditingInterview(interview)
                            setIsDialogOpen(true)
                          }}
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteInterview(interview.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Delete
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
