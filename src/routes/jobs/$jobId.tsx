import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import {
  MapPin,
  Briefcase,
  Clock,
  DollarSign,
  ArrowLeft,
  CheckCircle,
  Building2,
  Wifi,
} from 'lucide-react'
import jobs from '@/data/jobs'

export const Route = createFileRoute('/jobs/$jobId')({
  loader: ({ params }) => {
    const job = jobs.find((j) => j.id === parseInt(params.jobId))
    if (!job) throw notFound()
    return { job }
  },
  component: JobDetail,
  notFoundComponent: () => (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-500 text-lg">Job not found.</p>
        <Link to="/" className="mt-4 inline-block text-blue-600 hover:underline text-sm">
          ← Back to listings
        </Link>
      </div>
    </div>
  ),
})

function timeAgo(dateStr: string): string {
  const posted = new Date(dateStr)
  const now = new Date('2026-04-10')
  const days = Math.floor((now.getTime() - posted.getTime()) / (1000 * 60 * 60 * 24))
  if (days === 0) return 'Today'
  if (days === 1) return '1 day ago'
  return `${days} days ago`
}

function JobDetail() {
  const { job } = Route.useLoaderData()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-blue-600 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Jobs
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
              <Briefcase className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-base font-bold text-gray-900 hidden sm:block">
              JobFinder
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job title card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-7 h-7 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h1 className="text-2xl font-bold text-gray-900 leading-tight">
                    {job.title}
                  </h1>
                  <p className="text-base text-gray-600 mt-1 font-medium">{job.company}</p>

                  <div className="flex flex-wrap gap-3 mt-3">
                    <span className="flex items-center gap-1.5 text-sm text-gray-500">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </span>
                    {job.remote && (
                      <span className="flex items-center gap-1.5 text-sm text-green-600 font-medium">
                        <Wifi className="w-4 h-4" />
                        Remote OK
                      </span>
                    )}
                    <span className="flex items-center gap-1.5 text-sm text-gray-500">
                      <Briefcase className="w-4 h-4" />
                      {job.type}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      Posted {timeAgo(job.postedDate)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                About the Role
              </h2>
              <p className="text-gray-600 leading-relaxed">{job.description}</p>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Requirements
              </h2>
              <ul className="space-y-3">
                {job.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm leading-relaxed">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Benefits & Perks
              </h2>
              <ul className="space-y-3">
                {job.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Apply card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-20">
              <div className="flex items-center gap-2 mb-4">
                <DollarSign className="w-5 h-5 text-gray-400" />
                <span className="text-xl font-bold text-gray-900">{job.salary}</span>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors text-sm">
                Apply Now
              </button>
              <button className="w-full mt-2 border border-gray-200 hover:border-gray-300 text-gray-700 font-medium py-3 px-4 rounded-xl transition-colors text-sm hover:bg-gray-50">
                Save Job
              </button>

              <p className="text-xs text-gray-400 text-center mt-3">
                Easy apply — takes less than 5 minutes
              </p>
            </div>

            {/* Job meta card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Job Details</h3>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Category</span>
                  <span className="text-xs font-medium text-gray-800 bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">
                    {job.category}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Job Type</span>
                  <span className="text-xs font-medium text-gray-700">{job.type}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Location</span>
                  <span className="text-xs font-medium text-gray-700">
                    {job.remote ? `${job.location} (Remote)` : job.location}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Posted</span>
                  <span className="text-xs font-medium text-gray-700">
                    {timeAgo(job.postedDate)}
                  </span>
                </div>
              </div>
            </div>

            {/* Similar jobs link */}
            <div className="bg-blue-50 rounded-2xl border border-blue-100 p-5">
              <p className="text-sm font-medium text-blue-900 mb-1">
                Looking for more {job.category} roles?
              </p>
              <p className="text-xs text-blue-600 mb-3">
                Browse all {job.category.toLowerCase()} jobs in our listings.
              </p>
              <Link
                to="/"
                className="text-xs font-semibold text-blue-700 hover:text-blue-900 underline underline-offset-2"
              >
                View similar jobs →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
