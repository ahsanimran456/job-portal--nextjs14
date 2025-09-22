"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Users, Calendar, Plus, Clock, CheckCircle, TrendingUp, Star } from "lucide-react"
import { useRouter } from "next/navigation"

const sidebarItems = [
  { icon: <Briefcase className="h-5 w-5" />, label: "Dashboard", href: "/recruiter/dashboard", active: true },
  { icon: <Plus className="h-5 w-5" />, label: "Create Jobs", href: "/recruiter/jobs/create" },
  { icon: <Briefcase className="h-5 w-5" />, label: "Manage Jobs", href: "/recruiter/jobs" },
  { icon: <Users className="h-5 w-5" />, label: "Applications", href: "/recruiter/applications" },
  { icon: <Calendar className="h-5 w-5" />, label: "Interviews", href: "/recruiter/interviews" },
]

export default function RecruiterDashboard() {
  const router = useRouter()

  const stats = [
    {
      title: "Active Jobs",
      value: "12",
      icon: <Briefcase className="h-6 w-6" />,
      color: "text-blue-600",
      change: "+2 this week",
    },
    {
      title: "Total Applications",
      value: "48",
      icon: <Users className="h-6 w-6" />,
      color: "text-green-600",
      change: "+12 this week",
    },
    {
      title: "Interviews Scheduled",
      value: "8",
      icon: <Calendar className="h-6 w-6" />,
      color: "text-purple-600",
      change: "+3 this week",
    },
    {
      title: "Positions Filled",
      value: "3",
      icon: <CheckCircle className="h-6 w-6" />,
      color: "text-emerald-600",
      change: "+1 this month",
    },
  ]

  const recentApplications = [
    { name: "Sarah Johnson", position: "Frontend Developer", status: "pending", time: "2 hours ago" },
    { name: "Mike Chen", position: "Backend Developer", status: "shortlisted", time: "4 hours ago" },
    { name: "Emily Davis", position: "UI/UX Designer", status: "pending", time: "1 day ago" },
    { name: "Alex Rodriguez", position: "Full Stack Developer", status: "rejected", time: "2 days ago" },
  ]

  const upcomingInterviews = [
    { candidate: "Sarah Johnson", position: "Frontend Developer", time: "Today, 2:00 PM" },
    { candidate: "Mike Chen", position: "Backend Developer", time: "Tomorrow, 10:00 AM" },
    { candidate: "Lisa Wang", position: "Product Manager", time: "Friday, 3:00 PM" },
  ]

  return (
    <DashboardLayout sidebarItems={sidebarItems} title="Recruiter Dashboard">
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent">
              Dashboard Overview
            </h1>
            <p className="text-gray-600 text-lg">Manage your recruitment activities with ease</p>
          </div>
          <Button
            onClick={() => router.push("/recruiter/jobs/create")}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 group"
          >
            <Plus className="h-5 w-5 mr-2 group-hover:rotate-90 transition-transform duration-200" />
            Post New Job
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
                        : stat.color.includes("green")
                          ? "from-green-500 to-green-600"
                          : stat.color.includes("purple")
                            ? "from-purple-500 to-purple-600"
                            : "from-emerald-500 to-emerald-600"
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
                  <Users className="h-5 w-5 text-white" />
                </div>
                Recent Applications
              </CardTitle>
              <CardDescription className="text-gray-600">Latest candidate applications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentApplications.map((app, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-gray-100 hover:shadow-md transition-all duration-200 transform hover:scale-102"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {app.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{app.name}</p>
                        <p className="text-sm text-gray-600">{app.position}</p>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <Badge
                        variant={
                          app.status === "shortlisted"
                            ? "default"
                            : app.status === "rejected"
                              ? "destructive"
                              : "secondary"
                        }
                        className="shadow-sm"
                      >
                        {app.status}
                      </Badge>
                      <p className="text-xs text-gray-500">{app.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                className="w-full mt-6 bg-gradient-to-r from-transparent to-transparent hover:from-blue-50 hover:to-purple-50 border-2 border-blue-200 hover:border-blue-300 transition-all duration-200"
                onClick={() => router.push("/recruiter/applications")}
              >
                View All Applications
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
              <CardDescription className="text-gray-600">Scheduled interviews this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingInterviews.map((interview, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-purple-50 rounded-xl border border-gray-100 hover:shadow-md transition-all duration-200 transform hover:scale-102"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {interview.candidate.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{interview.candidate}</p>
                        <p className="text-sm text-gray-600">{interview.position}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-sm text-gray-600 bg-white/50 rounded-lg px-3 py-1">
                        <Clock className="h-4 w-4 mr-2 text-purple-500" />
                        {interview.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                className="w-full mt-6 bg-gradient-to-r from-transparent to-transparent hover:from-purple-50 hover:to-pink-50 border-2 border-purple-200 hover:border-purple-300 transition-all duration-200"
                onClick={() => router.push("/recruiter/interviews")}
              >
                View All Interviews
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
