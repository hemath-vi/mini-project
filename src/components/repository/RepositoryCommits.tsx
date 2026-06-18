import { motion } from 'framer-motion';
import { GitCommit, Copy, ExternalLink, TrendingUp, Shield, Book, Code, BarChart3 } from 'lucide-react';
import { clsx } from 'clsx';
import { Button, Card, Badge, Avatar } from '../ui';
import type { Commit } from '../../types';

interface RepositoryCommitsProps {
  commits: Commit[];
}

export function RepositoryCommits({ commits }: RepositoryCommitsProps) {
  return (
    <div className="space-y-6">
      {/* Leaderboard */}
      <Card variant="default" padding="lg">
        <h3 className="font-semibold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary-500" />
          Contribution Leaderboard
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {commits.slice(0, 3).map((commit, i) => (
            <div
              key={commit.id}
              className={clsx(
                'p-4 rounded-xl border-2',
                i === 0 && 'border-yellow-400 bg-yellow-50 dark:bg-yellow-900/10',
                i === 1 && 'border-neutral-400 bg-neutral-50 dark:bg-neutral-800',
                i === 2 && 'border-orange-400 bg-orange-50 dark:bg-orange-900/10'
              )}
            >
              <div className="flex items-center gap-3">
                <div className={clsx(
                  'w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm',
                  i === 0 && 'bg-yellow-400 text-yellow-900',
                  i === 1 && 'bg-neutral-400 text-white',
                  i === 2 && 'bg-orange-400 text-orange-900'
                )}>
                  {i + 1}
                </div>
                <Avatar src={commit.author.avatar} alt={commit.author.username} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-neutral-900 dark:text-white truncate">
                    {commit.author.username}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Score: {commit.contributionScore}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Commits List */}
      <div className="space-y-4">
        {commits.map((commit, index) => (
          <motion.div
            key={commit.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card variant="default" padding="lg">
              <div className="flex items-start gap-4">
                {/* Commit Graph Line */}
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-neutral-200 dark:bg-neutral-700 rounded-full flex items-center justify-center">
                    <GitCommit className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
                  </div>
                  {index < commits.length - 1 && (
                    <div className="w-0.5 h-full bg-neutral-200 dark:bg-neutral-700 min-h-[20px]" />
                  )}
                </div>

                {/* Commit Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                        {commit.message}
                      </h3>
                      <div className="flex items-center gap-3 mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                        <div className="flex items-center gap-2">
                          <Avatar src={commit.author.avatar} alt={commit.author.username} size="xs" />
                          <span>{commit.author.username}</span>
                        </div>
                        <span>committed {new Date(commit.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={commit.contributionScore >= 80 ? 'success' : commit.contributionScore >= 50 ? 'warning' : 'danger'}>
                        Score: {commit.contributionScore}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Quality Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mt-4">
                    <MetricBar
                      icon={<Code className="w-4 h-4" />}
                      label="Code Quality"
                      value={commit.quality.codeQuality}
                    />
                    <MetricBar
                      icon={<Book className="w-4 h-4" />}
                      label="Documentation"
                      value={commit.quality.documentationImpact}
                    />
                    <MetricBar
                      icon={<BarChart3 className="w-4 h-4" />}
                      label="Architecture"
                      value={commit.quality.architectureImpact}
                    />
                    <MetricBar
                      icon={<TrendingUp className="w-4 h-4" />}
                      label="Complexity"
                      value={Math.abs(commit.quality.complexityChange)}
                      inverse={commit.quality.complexityChange > 0}
                    />
                    <MetricBar
                      icon={<Shield className="w-4 h-4" />}
                      label="Security"
                      value={commit.quality.securityImpact}
                    />
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-6 mt-4 text-sm text-neutral-600 dark:text-neutral-400">
                    <span>{commit.filesChanged} files changed</span>
                    <span className="text-success-600 dark:text-success-400">+{commit.additions}</span>
                    <span className="text-red-600 dark:text-red-400">-{commit.deletions}</span>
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

function MetricBar({
  icon,
  label,
  value,
  inverse = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  inverse?: boolean;
}) {
  const getColor = () => {
    if (inverse) {
      return value >= 70 ? 'bg-red-500' : value >= 40 ? 'bg-warning-500' : 'bg-success-500';
    }
    return value >= 70 ? 'bg-success-500' : value >= 40 ? 'bg-warning-500' : 'bg-red-500';
  };

  return (
    <div className="flex flex-col items-center p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
      <div className="w-5 h-5 mb-2 text-neutral-500 dark:text-neutral-400">{icon}</div>
      <div className="text-xl font-bold text-neutral-900 dark:text-white">{value}</div>
      <div className="w-full h-1 mt-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
        <div
          className={clsx('h-full rounded-full', getColor())}
          style={{ width: `${value}%` }}
        />
      </div>
      <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 text-center">
        {label}
      </div>
    </div>
  );
}
