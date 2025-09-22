"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Briefcase, FileText, Calendar, User, MapPin, Building, DollarSign, Clock } from "lucide-react"
import { useRouter } from "next/navigation"

const sidebarItems = [
  { icon: <Search className="h-5 w-5" />, label: "Dashboard", href: "/jobseeker/dashboard" },
  { icon: <Briefcase className="h-5 w-5" />, label: "Job Listings", href: "/jobseeker/jobs", active: true },
  { icon: <FileText className="h-5 w-5" />, label: "My Applications", href: "/jobseeker/applications" },
  { icon: <Calendar className="h-5 w-5" />, label: "Interview Calendar", href: "/jobseeker/interviews" },
  { icon: <User className="h-5 w-5" />, label: "Profile & Resume", href: "/jobseeker/profile" },
]

interface Job {
  id: string
  title: string
  company: string
  location: string
  type: string
  salary: string
  description: string
  requirements: string
  posted: string
}

export default function JobListings() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [locationFilter, setLocationFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const router = useRouter()

  useEffect(() => {
    // Mock job data
    const mockJobs: Job[] = [
      {
        id: "1",
        title: "Senior Frontend Developer",
        company: "TechCorp Inc.",
        location: "San Francisco, CA",
        type: "Full Time",
        salary: "$80,000 - $120,000",
        description: "We are looking for a skilled Frontend Developer to join our team...",
        requirements: "3+ years React experience, TypeScript, CSS",
        posted: "2 days ago",
      },
      {
        id: "2",
        title: "UI/UX Designer",
        company: "Design Studio",
        location: "New York, NY",
        type: "Full Time",
        salary: "$70,000 - $90,000",
        description: "Join our creative team as a UI/UX Designer...",
        requirements: "Portfolio required, Figma, Adobe Creative Suite",
        posted: "3 days ago",
      },
      {
        id: "3",
        title: "Backend Developer",
        company: "StartupXYZ",
        location: "Remote",
        type: "Contract",
        salary: "$60,000 - $80,000",
        description: "Remote backend developer position for a growing startup...",
        requirements: "Node.js, Python, Database experience",
        posted: "1 week ago",
      },
      {
        id: "4",
        title: "Full Stack Developer",
        company: "Innovation Labs",
        location: "Austin, TX",
        type: "Full Time",
        salary: "$75,000 - $100,000",
        description: "Full stack developer role with modern technologies...",
        requirements: "React, Node.js, MongoDB, 2+ years experience",
        posted: "4 days ago",
      },
      {
        id: "5",
        title: "Product Manager",
        company: "Growth Co.",
        location: "Seattle, WA",
        type: "Full Time",
        salary: "$90,000 - $130,000",
        description: "Lead product development and strategy...",
        requirements: "MBA preferred, 5+ years PM experience",
        posted: "1 week ago",
      },
    ]
    setJobs(mockJobs)
  }, [])

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLocation = locationFilter === "all" || job.location.includes(locationFilter)
    const matchesType = typeFilter === "all" || job.type.toLowerCase() === typeFilter.toLowerCase()

    return matchesSearch && matchesLocation && matchesType
  })

  const handleApply = (jobId: string) => {
    router.push(`/jobseeker/jobs/${jobId}/apply`)
  }

  return (
    <DashboardLayout sidebarItems={sidebarItems} title="Job Listings">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Job Listings</h1>
            <p className="text-gray-600">Find your next opportunity</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search jobs by title or company..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="w-full lg:w-48">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="San Francisco">San Francisco</SelectItem>
                  <SelectItem value="New York">New York</SelectItem>
                  <SelectItem value="Remote">Remote</SelectItem>
                  <SelectItem value="Austin">Austin</SelectItem>
                  <SelectItem value="Seattle">Seattle</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full lg:w-48">
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="full time">Full Time</SelectItem>
                  <SelectItem value="part time">Part Time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="internship">Internship</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            {filteredJobs.length === 0 ? (
              <div className="text-center py-8">
                <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No jobs found matching your criteria.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredJobs.map((job) => (
                  <div key={job.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                          <Badge variant="secondary">{job.type}</Badge>
                        </div>

                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center">
                            <Building className="h-4 w-4 mr-1" />
                            {job.company}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <DollarSign className="h-4 w-4 mr-1" />
                            {job.salary}
                          </div>
                        </div>

                        <p className="text-gray-700 mb-3 line-clamp-2">{job.description}</p>

                        <div className="text-sm text-gray-600 mb-3">
                          <strong>Requirements:</strong> {job.requirements}
                        </div>

                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="h-4 w-4 mr-1" />
                          Posted {job.posted}
                        </div>
                      </div>

                      <div className="ml-6">
                        <Button onClick={() => handleApply(job.id)} className="bg-blue-600 hover:bg-blue-700">
                          Apply Now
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
