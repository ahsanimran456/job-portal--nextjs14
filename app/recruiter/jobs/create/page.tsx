"use client"

import type React from "react"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { Briefcase, Users, Calendar, Plus, ArrowLeft } from "lucide-react"

const sidebarItems = [
  { icon: <Briefcase className="h-5 w-5" />, label: "Dashboard", href: "/recruiter/dashboard" },
  { icon: <Plus className="h-5 w-5" />, label: "Create Jobs", href: "/recruiter/jobs/create", active: true },
  { icon: <Briefcase className="h-5 w-5" />, label: "Manage Jobs", href: "/recruiter/jobs" },
  { icon: <Users className="h-5 w-5" />, label: "Applications", href: "/recruiter/applications" },
  { icon: <Calendar className="h-5 w-5" />, label: "Interviews", href: "/recruiter/interviews" },
]

export default function CreateJob() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    const formData = new FormData(e.currentTarget)
    const jobData = {
      title: formData.get("title"),
      description: formData.get("description"),
      requirements: formData.get("requirements"),
      salaryMin: formData.get("salaryMin"),
      salaryMax: formData.get("salaryMax"),
      location: formData.get("location"),
      jobType: formData.get("jobType"),
      deadline: formData.get("deadline"),
      createdAt: new Date().toISOString(),
      id: Date.now().toString(),
    }

    // Save to localStorage (simulate API call)
    const existingJobs = JSON.parse(localStorage.getItem("jobs") || "[]")
    existingJobs.push(jobData)
    localStorage.setItem("jobs", JSON.stringify(existingJobs))

    setTimeout(() => {
      setIsLoading(false)
      router.push("/recruiter/jobs")
    }, 1000)
  }

  return (
    <DashboardLayout sidebarItems={sidebarItems} title="Create Job">
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Create New Job</h1>
            <p className="text-gray-600">Post a new job opening</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Job Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Job Title *</Label>
                  <Input id="title" name="title" placeholder="e.g. Senior Frontend Developer" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <Input id="location" name="location" placeholder="e.g. San Francisco, CA" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Job Description *</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe the role, responsibilities, and what you're looking for..."
                  className="min-h-32"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="requirements">Requirements *</Label>
                <Textarea
                  id="requirements"
                  name="requirements"
                  placeholder="List the required skills, experience, and qualifications..."
                  className="min-h-24"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="jobType">Job Type *</Label>
                  <Select name="jobType" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select job type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full-time">Full Time</SelectItem>
                      <SelectItem value="part-time">Part Time</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                      <SelectItem value="internship">Internship</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="salaryMin">Min Salary ($)</Label>
                  <Input id="salaryMin" name="salaryMin" type="number" placeholder="50000" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="salaryMax">Max Salary ($)</Label>
                  <Input id="salaryMax" name="salaryMax" type="number" placeholder="80000" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="deadline">Application Deadline</Label>
                <Input id="deadline" name="deadline" type="date" />
              </div>

              <div className="flex space-x-4">
                <Button type="submit" disabled={isLoading} className="bg-blue-600 hover:bg-blue-700">
                  {isLoading ? "Creating..." : "Create Job"}
                </Button>
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
