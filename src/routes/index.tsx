import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, useMemo } from 'react'
import { Search, MapPin, Briefcase, Clock, ChevronRight } from 'lucide-react'
import jobs, { categories, type Job } from '@/data/jobs'

export const Route = createFileRoute('/')({
  component: JobFinder,
})

function timeAgo(dateStr: string): string {
  const posted = new Date(dateStr)
  const now = new Date('2026-04-10')
  const days = Math.floor((now.getTime() - posted.getTime()) / (1000 * 60 * 60 * 24))
  if (days === 0) return 'Today'
  if (days === 1) return '1 day ago'
  return `${days} days ago`
}

function JobCard({ job }: { job: Job }) {
  return (
    <Link
      to="/jobs/$jobId"
      params={{ jobId: job.id.toString() }}
      className="block group"
    >
      <div className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-400 hover:shadow-md transition-all duration-200">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 text-base group-hover:text-blue-600 transition-colors truncate">
              {job.title}
            </h3>
            <p className="text-sm text-gray-600 mt-0.5">{job.company}</p>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500 flex-shrink-0 mt-0.5 transition-colors" />
        </div>

        <p className="text-sm text-gray-500 mt-3 line-clamp-2 leading-relaxed">
          {job.shortDescription}
        </p>

        <div className="flex flex-wrap items-center gap-3 mt-4">
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <MapPin className="w-3.5 h-3.5" />
            {job.remote ? 'Remote' : job.location}
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <Briefcase className="w-3.5 h-3.5" />
            {job.type}
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <Clock className="w-3.5 h-3.5" />
            {timeAgo(job.postedDate)}
          </span>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <span className="text-sm font-medium text-gray-800">{job.salary}</span>
          <div className="flex gap-2">
            <span className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-medium">
              {job.category}
            </span>
            {job.remote && (
              <span className="text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-full font-medium">
                Remote
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}

function JobFinder() {
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeType, setActiveType] = useState('All')

  const jobTypes = ['All', 'Full-time', 'Part-time', 'Contract', 'Internship']

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      const kw = keyword.toLowerCase()
      const matchesKeyword =
        !kw ||
        job.title.toLowerCase().includes(kw) ||
        job.company.toLowerCase().includes(kw) ||
        job.shortDescription.toLowerCase().includes(kw)

      const loc = location.toLowerCase()
      const matchesLocation =
        !loc ||
        job.location.toLowerCase().includes(loc) ||
        (job.remote && 'remote'.includes(loc))

      const matchesCategory =
        activeCategory === 'All' || job.category === activeCategory

      const matchesType = activeType === 'All' || job.type === activeType

      return matchesKeyword && matchesLocation && matchesCategory && matchesType
    })
  }, [keyword, location, activeCategory, activeType])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900">JobFinder</span>
          </div>
          <span className="text-sm text-gray-500">{jobs.length} open positions</span>
        </div>
      </header>

      {/* Hero / Search */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Find Your Next Opportunity
          </h1>
          <p className="text-blue-100 mb-8 text-base">
            Browse hundreds of jobs from top companies. Filter by role, location, and more.
          </p>

          <div className="bg-white rounded-2xl shadow-xl p-2 flex flex-col sm:flex-row gap-2">
            <div className="flex items-center gap-2 flex-1 px-3 py-2 bg-gray-50 rounded-xl">
              <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Job title, company, or keyword..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="bg-transparent outline-none text-gray-800 placeholder-gray-400 text-sm w-full"
              />
            </div>
            <div className="flex items-center gap-2 flex-1 px-3 py-2 bg-gray-50 rounded-xl">
              <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="City, state, or 'remote'..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="bg-transparent outline-none text-gray-800 placeholder-gray-400 text-sm w-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="mb-6 space-y-3">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Job type filter */}
          <div className="flex flex-wrap gap-2">
            {jobTypes.map((type) => (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
                  activeType === type
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:text-gray-800'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Results header */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-600">
            {filtered.length === 0
              ? 'No jobs found'
              : `Showing ${filtered.length} job${filtered.length !== 1 ? 's' : ''}`}
          </p>
          {(keyword || location || activeCategory !== 'All' || activeType !== 'All') && (
            <button
              onClick={() => {
                setKeyword('')
                setLocation('')
                setActiveCategory('All')
                setActiveType('All')
              }}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Job listings grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <Search className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="text-lg font-medium text-gray-500">No jobs match your search</p>
            <p className="text-sm mt-1">Try adjusting your filters or search terms</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
