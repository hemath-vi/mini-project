import { motion } from 'framer-motion';
import { GitPullRequest, Merge, XCircle, AlertTriangle, CheckCircle, MessageSquare, FileCode, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';
import { Button, Card, Badge, Avatar } from '../ui';
import type { PullRequest } from '../../types';

interface RepositoryPullRequestsProps {
  pullRequests: PullRequest[];
}

export function RepositoryPullRequests({ pullRequests }: RepositoryPullRequestsProps) {
  const statusOptions = ['all', 'open', 'merged', 'closed'];

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        {statusOptions.map((status) => (
          <button
            key={status}
            className={clsx(
              'px-4 py-2 text-sm rounded-lg transition-colors capitalize',
              status === 'all'
                ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900'
                : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700'
            )}
          >
            {status}
          </button>
        ))}
        <div className="ml-auto flex gap-2">
          <Button variant="secondary" size="sm">
            <AlertTriangle className="w-4 h-4 mr-1" />
            High Risk
          </Button>
          <Button variant="primary" size="sm">
            New Pull Request
          </Button>
        </div>
      </div>

      {/* PR List */}
      <div className="space-y-4">
        {pullRequests.map((pr, index) => (
          <motion.div
            key={pr.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card variant="hoverable" padding="lg" className="cursor-pointer">
              <div className="flex items-start gap-4">
                {/* Status Icon */}
                <div className={clsx(
                  'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                  pr.status === 'open' && 'bg-success-100 dark:bg-success-900/30',
                  pr.status === 'merged' && 'bg-accent-100 dark:bg-accent-900/30',
                  pr.status === 'closed' && 'bg-red-100 dark:bg-red-900/30'
                )}>
                  {pr.status === 'open' && <GitPullRequest className="w-5 h-5 text-success-600 dark:text-success-400" />}
                  {pr.status === 'merged' && <Merge className="w-5 h-5 text-accent-600 dark:text-accent-400" />}
                  {pr.status === 'closed' && <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400">
                        {pr.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                        <Avatar src={pr.author.avatar} alt={pr.author.username} size="xs" />
                        <span>{pr.author.username}</span>
                        <span>opened {new Date(pr.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Badge
                      variant={pr.status === 'open' ? 'success' : pr.status === 'merged' ? 'primary' : 'danger'}
                    >
                      {pr.status}
                    </Badge>
                  </div>

                  {/* AI Summary */}
                  <div className="mt-4 p-4 bg-neutral-50 dark:bg-neutral-800 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
                        AI Summary
                      </span>
                    </div>
                    <p className="text-sm text-neutral-700 dark:text-neutral-300">
                      {pr.aiSummary}
                    </p>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                    <MetricCard
                      label="Impact Score"
                      value={pr.impactScore}
                      variant={pr.impactScore >= 70 ? 'success' : pr.impactScore >= 40 ? 'warning' : 'danger'}
                    />
                    <MetricCard
                      label="Risk Score"
                      value={pr.riskScore}
                      variant={pr.riskScore <= 30 ? 'success' : pr.riskScore <= 60 ? 'warning' : 'danger'}
                    />
                    <MetricCard
                      label="Contribution"
                      value={pr.contributionScore}
                      variant={pr.contributionScore >= 70 ? 'success' : pr.contributionScore >= 40 ? 'warning' : 'danger'}
                    />
                    <div className="flex flex-col justify-center">
                      <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                        <span className="flex items-center gap-1">
                          <FileCode className="w-4 h-4" />
                          {pr.filesChanged} files
                        </span>
                        <span className="text-success-500">+{pr.additions}</span>
                        <span className="text-red-500">-{pr.deletions}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                    <Button variant="primary" size="sm">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Approve
                    </Button>
                    <Button variant="secondary" size="sm">
                      Request Changes
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MessageSquare className="w-4 h-4 mr-1" />
                      Comment
                    </Button>
                    <Button variant="ghost" size="sm" className="ml-auto">
                      View Details
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  variant,
}: {
  label: string;
  value: number;
  variant: 'success' | 'warning' | 'danger';
}) {
  const colors = {
    success: 'bg-success-500',
    warning: 'bg-warning-500',
    danger: 'bg-red-500',
  };

  const bgColors = {
    success: 'bg-success-100 dark:bg-success-900/20',
    warning: 'bg-warning-100 dark:bg-warning-900/20',
    danger: 'bg-red-100 dark:bg-red-900/20',
  };

  const textColors = {
    success: 'text-success-600 dark:text-success-400',
    warning: 'text-warning-600 dark:text-warning-400',
    danger: 'text-red-600 dark:text-red-400',
  };

  return (
    <div className={clsx('p-3 rounded-lg', bgColors[variant])}>
      <div className="text-xs text-neutral-500 dark:text-neutral-400 mb-1">{label}</div>
      <div className="flex items-center gap-2">
        <div className={clsx('text-2xl font-bold', textColors[variant])}>{value}</div>
        <div className="flex-1 h-1.5 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
          <div
            className={clsx('h-full rounded-full', colors[variant])}
            style={{ width: `${value}%` }}
          />
        </div>
      </div>
    </div>
  );
}
