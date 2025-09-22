"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Briefcase, FileText, Calendar, User, Clock, MapPin, Building, TrendingUp, Star } from "lucide-react"
import { useRouter } from "next/navigation"

const sidebarItems = [
  { icon: <Search className="h-5 w-5" />, label: "Dashboard", href: "/jobseeker/dashboard", active: true },
  { icon: <Briefcase className="h-5 w-5" />, label: "Job Listings", href: "/jobseeker/jobs" },
  { icon: <FileText className="h-5 w-5" />, label: "My Applications", href: "/jobseeker/applications" },
  { icon: <Calendar className="h-5 w-5" />, label: "Interview Calendar", href: "/jobseeker/interviews" },
  { icon: <User className="h-5 w-5" />, label: "Profile & Resume", href: "/jobseeker/profile" },
]

export default function JobSeekerDashboard() {
  const router = useRouter()

  const stats = [
    {
      title: "Jobs Applied",
      value: "8",
      icon: <FileText className="h-6 w-6" />,
      color: "text-blue-600",
      change: "+2 this week",
    },
    {
      title: "Applications Pending",
      value: "5",
      icon: <Clock className="h-6 w-6" />,
      color: "text-yellow-600",
      change: "3 responses due",
    },
    {
      title: "Interviews Scheduled",
      value: "2",
      icon: <Calendar className="h-6 w-6" />,
      color: "text-green-600",
      change: "1 this week",
    },
    {
      title: "Profile Views",
      value: "24",
      icon: <User className="h-6 w-6" />,
      color: "text-purple-600",
      change: "+8 this week",
    },
  ]

  const recentJobs = [
    {
      title: "Senior Frontend Developer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      type: "Full Time",
      salary: "$80,000 - $120,000",
      posted: "2 days ago",
    },
    {
      title: "UI/UX Designer",
      company: "Design Studio",
      location: "New York, NY",
      type: "Full Time",
      salary: "$70,000 - $90,000",
      posted: "3 days ago",
    },
    {
      title: "Backend Developer",
      company: "StartupXYZ",
      location: "Remote",
      type: "Contract",
      salary: "$60,000 - $80,000",
      posted: "1 week ago",
    },
  ]

  const upcomingInterviews = [
    { company: "TechCorp Inc.", position: "Frontend Developer", date: "Today", time: "2:00 PM" },
    { company: "Design Studio", position: "UI/UX Designer", date: "Tomorrow", time: "10:00 AM" },
  ]

  return (
    <DashboardLayout sidebarItems={sidebarItems} title="Job Seeker Dashboard">
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent">
              Dashboard Overview
            </h1>
            <p className="text-gray-600 text-lg">Track your job search progress and opportunities</p>
          </div>
          <Button
            onClick={() => router.push("/jobseeker/jobs")}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 group"
          >
            <Search className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform duration-200" />
            Browse Jobs
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="bg-white/80 backdrop-blur-sm border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-r ${
                      stat.color.includes("blue")
                        ? "from-blue-500 to-blue-600"
                        : stat.color.includes("yellow")
                          ? "from-yellow-500 to-yellow-600"
                          : stat.color.includes("green")
                            ? "from-green-500 to-green-600"
                            : "from-purple-500 to-purple-600"
                    } shadow-lg group-hover:shadow-xl transition-shadow`}
                  >
                    <div className="text-white">{stat.icon}</div>
                  </div>
                  <TrendingUp className="h-4 w-4 text-green-500" />
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-green-600 font-medium flex items-center">
                    <Star className="h-3 w-3 mr-1" />
                    {stat.change}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-white/80 backdrop-blur-sm border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-xl">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg mr-3">
                  <Briefcase className="h-5 w-5 text-white" />
                </div>
                Recent Job Opportunities
              </CardTitle>
              <CardDescription className="text-gray-600">Latest jobs matching your profile</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentJobs.map((job, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-all duration-300 transform hover:scale-102 bg-gradient-to-r from-white to-blue-50"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 text-lg">{job.title}</h3>
                        <div className="flex items-center text-sm text-gray-600 mt-2">
                          <Building className="h-4 w-4 mr-2 text-blue-500" />
                          {job.company}
                        </div>
                      </div>
                      <Badge
                        variant="secondary"
                        className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 border-blue-200"
                      >
                        {job.type}
                      </Badge>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 mb-3">
                      <MapPin className="h-4 w-4 mr-2 text-green-500" />
                      {job.location}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                        {job.salary}
                      </span>
                      <div className="flex items-center space-x-3">
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{job.posted}</span>
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                        >
                          Apply Now
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                className="w-full mt-6 bg-gradient-to-r from-transparent to-transparent hover:from-blue-50 hover:to-purple-50 border-2 border-blue-200 hover:border-blue-300 transition-all duration-200"
                onClick={() => router.push("/jobseeker/jobs")}
              >
                View All Jobs
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-xl">
                <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg mr-3">
                  <Calendar className="h-5 w-5 text-white" />
                </div>
                Upcoming Interviews
              </CardTitle>
              <CardDescription className="text-gray-600">Your scheduled interviews</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingInterviews.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calendar className="h-8 w-8 text-gray-400" />
                    </div>
                    <p className="text-gray-600 font-medium">No upcoming interviews</p>
                    <p className="text-gray-500 text-sm mt-1">Keep applying to schedule interviews</p>
                  </div>
                ) : (
                  upcomingInterviews.map((interview, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-purple-50 rounded-xl border border-gray-100 hover:shadow-md transition-all duration-200 transform hover:scale-102"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {interview.company.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{interview.company}</p>
                          <p className="text-sm text-gray-600">{interview.position}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center text-sm text-gray-600 bg-white/50 rounded-lg px-3 py-1">
                          <Clock className="h-4 w-4 mr-2 text-purple-500" />
                          {interview.date}, {interview.time}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <Button
                variant="outline"
                className="w-full mt-6 bg-gradient-to-r from-transparent to-transparent hover:from-purple-50 hover:to-pink-50 border-2 border-purple-200 hover:border-purple-300 transition-all duration-200"
                onClick={() => router.push("/jobseeker/interviews")}
              >
                View Calendar
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
