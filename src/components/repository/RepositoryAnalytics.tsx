import { motion } from 'framer-motion';
import { TrendingUp, Users, GitPullRequest, AlertCircle, Star, Activity, Calendar, BarChart3 } from 'lucide-react';
import { Card, Badge } from '../ui';
import type { Repository } from '../../types';

interface RepositoryAnalyticsProps {
  repository: Repository;
}

export function RepositoryAnalytics({ repository }: RepositoryAnalyticsProps) {
  const weeklyData = [
    { day: 'Mon', commits: 45, issues: 12, prs: 8 },
    { day: 'Tue', commits: 62, issues: 8, prs: 12 },
    { day: 'Wed', commits: 58, issues: 15, prs: 6 },
    { day: 'Thu', commits: 71, issues: 9, prs: 15 },
    { day: 'Fri', commits: 65, issues: 11, prs: 9 },
    { day: 'Sat', commits: 32, issues: 5, prs: 4 },
    { day: 'Sun', commits: 28, issues: 3, prs: 2 },
  ];

  const metrics = [
    {
      label: 'Quality Score',
      value: 85,
      trend: '+5%',
      positive: true,
      description: 'Based on code review, test coverage, and documentation',
    },
    {
      label: 'Community Health',
      value: 92,
      trend: '+8%',
      positive: true,
      description: 'Issue response time, contributor retention, discussion activity',
    },
    {
      label: 'Security Score',
      value: 78,
      trend: '-2%',
      positive: false,
      description: 'Vulnerability scan, dependency audit, code analysis',
    },
    {
      label: 'Activity Index',
      value: 88,
      trend: '+3%',
      positive: true,
      description: 'Commit frequency, PR merge rate, contributor activity',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: <Star className="w-5 h-5" />, label: 'Stars', value: repository.stars.toLocaleString(), change: '+234' },
          { icon: <Users className="w-5 h-5" />, label: 'Contributors', value: repository.contributors, change: '+12' },
          { icon: <GitPullRequest className="w-5 h-5" />, label: 'Open PRs', value: repository.pullRequests, change: '+5' },
          { icon: <AlertCircle className="w-5 h-5" />, label: 'Open Issues', value: repository.openIssues, change: '-18' },
        ].map((stat) => (
          <Card key={stat.label} variant="default" padding="md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600 dark:text-primary-400">
                {stat.icon}
              </div>
              <div>
                <p className="text-2xl font-bold text-neutral-900 dark:text-white">{stat.value}</p>
                <div className="flex items-center gap-2">
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">{stat.label}</p>
                  <Badge variant={stat.change.startsWith('+') ? 'success' : 'warning'} size="sm">
                    {stat.change}
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quality Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card variant="default" padding="lg" className="h-full">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                  {metric.label}
                </h3>
                <Badge variant={metric.positive ? 'success' : 'danger'} size="sm">
                  {metric.trend}
                </Badge>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-neutral-900 dark:text-white">
                  {metric.value}
                </span>
                <span className="text-neutral-500 dark:text-neutral-400 mb-1">/ 100</span>
              </div>
              <div className="mt-4 h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.value}%` }}
                  transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                  className={`h-full rounded-full ${
                    metric.value >= 80 ? 'bg-success-500' : metric.value >= 60 ? 'bg-warning-500' : 'bg-red-500'
                  }`}
                />
              </div>
              <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
                {metric.description}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Weekly Activity Chart */}
      <Card variant="default" padding="lg">
        <h3 className="font-semibold text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary-500" />
          Weekly Activity
        </h3>
        <div className="flex items-end gap-4 h-48">
          {weeklyData.map((data, i) => {
            const maxValue = Math.max(...weeklyData.map((d) => d.commits + d.issues + d.prs));
            const total = data.commits + data.issues + data.prs;
            const height = (total / maxValue) * 100;

            return (
              <div key={data.day} className="flex-1 flex flex-col items-center gap-2">
                <div className="relative w-full flex flex-col justify-end h-36 gap-0.5">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.prs / (data.commits + data.issues + data.prs)) * height}%` }}
                    transition={{ delay: i * 0.05 }}
                    className="w-full bg-accent-500 rounded-t"
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.issues / (data.commits + data.issues + data.prs)) * height}%` }}
                    transition={{ delay: i * 0.05 }}
                    className="w-full bg-warning-500"
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.commits / (data.commits + data.issues + data.prs)) * height}%` }}
                    transition={{ delay: i * 0.05 }}
                    className="w-full bg-primary-500 rounded-b"
                  />
                </div>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">{data.day}</span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-6 mt-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary-500 rounded" />
            <span className="text-sm text-neutral-600 dark:text-neutral-400">Commits</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-warning-500 rounded" />
            <span className="text-sm text-neutral-600 dark:text-neutral-400">Issues</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-accent-500 rounded" />
            <span className="text-sm text-neutral-600 dark:text-neutral-400">PRs</span>
          </div>
        </div>
      </Card>

      {/* Contribution Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="default" padding="lg">
          <h3 className="font-semibold text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary-500" />
            Contribution Types
          </h3>
          <div className="space-y-4">
            {[
              { label: 'Code', value: 45, color: 'bg-primary-500' },
              { label: 'Documentation', value: 25, color: 'bg-accent-500' },
              { label: 'Bug Fixes', value: 15, color: 'bg-warning-500' },
              { label: 'Tests', value: 10, color: 'bg-success-500' },
              { label: 'Other', value: 5, color: 'bg-neutral-500' },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-neutral-600 dark:text-neutral-400">{item.label}</span>
                  <span className="font-medium text-neutral-900 dark:text-white">{item.value}%</span>
                </div>
                <div className="h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card variant="default" padding="lg">
          <h3 className="font-semibold text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary-500" />
            Activity Timeline
          </h3>
          <div className="space-y-4">
            {[
              { time: 'Today', events: '15 commits, 3 PRs merged' },
              { time: 'Yesterday', events: '23 commits, 5 issues resolved' },
              { time: 'This Week', events: '156 commits, 12 PRs, 8 issues' },
              { time: 'This Month', events: '623 commits, 45 PRs, 34 issues' },
              { time: 'All Time', events: '15,234 commits, 892 PRs, 567 issues' },
            ].map((item, i) => (
              <div
                key={item.time}
                className={`flex items-center justify-between py-3 ${
                  i < 4 ? 'border-b border-neutral-200 dark:border-neutral-800' : ''
                }`}
              >
                <div>
                  <p className="font-medium text-neutral-900 dark:text-white">{item.time}</p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">{item.events}</p>
                </div>
                <TrendingUp className="w-5 h-5 text-success-500" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
