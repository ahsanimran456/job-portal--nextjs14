"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Briefcase, Users, Calendar, Plus, Search, Edit, Trash2, MapPin, DollarSign } from "lucide-react"
import { useRouter } from "next/navigation"

const sidebarItems = [
  { icon: <Briefcase className="h-5 w-5" />, label: "Dashboard", href: "/recruiter/dashboard" },
  { icon: <Plus className="h-5 w-5" />, label: "Create Jobs", href: "/recruiter/jobs/create" },
  { icon: <Briefcase className="h-5 w-5" />, label: "Manage Jobs", href: "/recruiter/jobs", active: true },
  { icon: <Users className="h-5 w-5" />, label: "Applications", href: "/recruiter/applications" },
  { icon: <Calendar className="h-5 w-5" />, label: "Interviews", href: "/recruiter/interviews" },
]

interface Job {
  id: string
  title: string
  description: string
  requirements: string
  salaryMin: string
  salaryMax: string
  location: string
  jobType: string
  deadline: string
  createdAt: string
}

export default function ManageJobs() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const router = useRouter()

  useEffect(() => {
    const savedJobs = JSON.parse(localStorage.getItem("jobs") || "[]")
    setJobs(savedJobs)
  }, [])

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const deleteJob = (jobId: string) => {
    const updatedJobs = jobs.filter((job) => job.id !== jobId)
    setJobs(updatedJobs)
    localStorage.setItem("jobs", JSON.stringify(updatedJobs))
  }

  const formatSalary = (min: string, max: string) => {
    if (!min && !max) return "Salary not specified"
    if (!max) return `$${Number.parseInt(min).toLocaleString()}+`
    if (!min) return `Up to $${Number.parseInt(max).toLocaleString()}`
    return `$${Number.parseInt(min).toLocaleString()} - $${Number.parseInt(max).toLocaleString()}`
  }

  return (
    <DashboardLayout sidebarItems={sidebarItems} title="Manage Jobs">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Manage Jobs</h1>
            <p className="text-gray-600">View and manage your job postings</p>
          </div>
          <Button onClick={() => router.push("/recruiter/jobs/create")} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Post New Job
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center space-x-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search jobs by title or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filteredJobs.length === 0 ? (
              <div className="text-center py-8">
                <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No jobs found. Create your first job posting!</p>
                <Button
                  onClick={() => router.push("/recruiter/jobs/create")}
                  className="mt-4 bg-blue-600 hover:bg-blue-700"
                >
                  Create Job
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredJobs.map((job) => (
                  <div key={job.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                          <Badge variant="secondary">{job.jobType}</Badge>
                        </div>

                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <DollarSign className="h-4 w-4 mr-1" />
                            {formatSalary(job.salaryMin, job.salaryMax)}
                          </div>
                        </div>

                        <p className="text-gray-700 mb-3 line-clamp-2">{job.description}</p>

                        <div className="text-sm text-gray-500">
                          Posted: {new Date(job.createdAt).toLocaleDateString()}
                          {job.deadline && (
                            <span className="ml-4">Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
                          )}
                        </div>
                      </div>

                      <div className="flex space-x-2 ml-4">
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteJob(job.id)}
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
