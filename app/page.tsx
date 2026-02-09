'use client'

import { useState } from 'react'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { 
  TrendingUp, 
  Users, 
  Eye, 
  Heart, 
  MessageCircle, 
  Share2,
  Clock,
  Calendar,
  Download,
  Linkedin
} from 'lucide-react'

// Mock data - in real app this would come from LinkedIn API
const performanceData = [
  { date: 'Mon', views: 1200, likes: 45, comments: 12 },
  { date: 'Tue', views: 1800, likes: 67, comments: 18 },
  { date: 'Wed', views: 2400, likes: 89, comments: 24 },
  { date: 'Thu', views: 1600, likes: 52, comments: 15 },
  { date: 'Fri', views: 3200, likes: 134, comments: 42 },
  { date: 'Sat', views: 900, likes: 28, comments: 8 },
  { date: 'Sun', views: 1100, likes: 34, comments: 10 },
]

const bestTimesData = [
  { time: '8am', engagement: 65 },
  { time: '10am', engagement: 85 },
  { time: '12pm', engagement: 45 },
  { time: '2pm', engagement: 70 },
  { time: '4pm', engagement: 90 },
  { time: '6pm', engagement: 55 },
  { time: '8pm', engagement: 40 },
]

const postTypeData = [
  { name: 'Text', value: 35, color: '#0077b5' },
  { name: 'Image', value: 40, color: '#00a0dc' },
  { name: 'Video', value: 20, color: '#665ed0' },
  { name: 'Article', value: 5, color: '#915907' },
]

const recentPosts = [
  { id: 1, content: 'Just launched my new project! 🚀', views: 3240, likes: 156, comments: 42, date: '2h ago' },
  { id: 2, content: '10 tips for better code reviews...', views: 2100, likes: 89, comments: 23, date: '1d ago' },
  { id: 3, content: 'The future of AI in development', views: 4500, likes: 234, comments: 67, date: '2d ago' },
  { id: 4, content: 'Why I switched to TypeScript', views: 1800, likes: 67, comments: 19, date: '3d ago' },
]

const StatCard = ({ title, value, change, icon: Icon, color }: any) => (
  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-slate-400 text-sm">{title}</p>
        <p className="text-2xl font-bold text-white mt-1">{value}</p>
        {change && (
          <p className={`text-sm mt-2 ${change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {change >= 0 ? '↑' : '↓'} {Math.abs(change)}% vs last week
          </p>
        )}
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
    </div>
  </div>
)

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState('7d')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-[#0077b5] p-2 rounded-lg">
                <Linkedin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">LinkedIn Analytics</h1>
                <p className="text-slate-400 text-sm">Track your post performance</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white text-sm"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
              <button className="flex items-center gap-2 bg-[#0077b5] hover:bg-[#006396] text-white px-4 py-2 rounded-lg text-sm font-medium transition">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Total Views" 
            value="12,240" 
            change={23}
            icon={Eye}
            color="bg-blue-500"
          />
          <StatCard 
            title="Engagements" 
            value="449" 
            change={18}
            icon={Heart}
            color="bg-pink-500"
          />
          <StatCard 
            title="Comments" 
            value="128" 
            change={15}
            icon={MessageCircle}
            color="bg-green-500"
          />
          <StatCard 
            title="Shares" 
            value="67" 
            change={-5}
            icon={Share2}
            color="bg-purple-500"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Performance Chart */}
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              Performance Over Time
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="date" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                    labelStyle={{ color: '#94a3b8' }}
                  />
                  <Line type="monotone" dataKey="views" stroke="#0077b5" strokeWidth={2} />
                  <Line type="monotone" dataKey="likes" stroke="#ec4899" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Best Times Chart */}
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-green-400" />
              Best Times to Post
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={bestTimesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                    labelStyle={{ color: '#94a3b8' }}
                  />
                  <Bar dataKey="engagement" fill="#0077b5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-slate-400 text-sm mt-4">
              💡 <strong className="text-white">4:00 PM</strong> is your best performing time
            </p>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Post Types */}
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold text-white mb-4">Post Types</h2>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={postTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {postTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-3 justify-center mt-2">
              {postTypeData.map((type) => (
                <div key={type.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: type.color }} />
                  <span className="text-slate-400 text-sm">{type.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Posts */}
          <div className="lg:col-span-2 bg-slate-800/50 rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-400" />
              Recent Posts
            </h2>
            <div className="space-y-4">
              {recentPosts.map((post) => (
                <div key={post.id} className="flex items-start justify-between p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                  <div className="flex-1">
                    <p className="text-white font-medium">{post.content}</p>
                    <p className="text-slate-400 text-sm mt-1">{post.date}</p>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1 text-slate-400">
                      <Eye className="w-4 h-4" /> {post.views.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1 text-pink-400">
                      <Heart className="w-4 h-4" /> {post.likes}
                    </span>
                    <span className="flex items-center gap-1 text-green-400">
                      <MessageCircle className="w-4 h-4" /> {post.comments}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-slate-500 text-sm">
          <p>Built with 💜 during Money Loop Cycle #5</p>
          <p className="mt-1">Connect your LinkedIn account to see your real data</p>
        </footer>
      </main>
    </div>
  )
}
