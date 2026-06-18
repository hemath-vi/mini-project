import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star,
  GitFork,
  Eye,
  AlertCircle,
  GitPullRequest,
  MessageSquare,
  History,
  BarChart3,
  Code,
  Bot,
  ChevronLeft,
  ExternalLink,
  Settings,
} from 'lucide-react';
import { clsx } from 'clsx';
import { Button, Card, Badge } from '../components/ui';
import { mockRepositories, mockPullRequests, mockCommits, mockChannels, mockMessages } from '../data/mockData';
import { RepositoryOverview } from '../components/repository/RepositoryOverview';
import { RepositoryAIChat } from '../components/repository/RepositoryAIChat';
import { RepositoryPullRequests } from '../components/repository/RepositoryPullRequests';
import { RepositoryDiscussions } from '../components/repository/RepositoryDiscussions';
import { RepositoryCommits } from '../components/repository/RepositoryCommits';
import { RepositoryAnalytics } from '../components/repository/RepositoryAnalytics';

const tabs = [
  { id: 'overview', label: 'Overview', icon: Eye },
  { id: 'code', label: 'Code', icon: Code },
  { id: 'ai-chat', label: 'AI Chat', icon: Bot },
  { id: 'pull-requests', label: 'Pull Requests', icon: GitPullRequest },
  { id: 'issues', label: 'Issues', icon: AlertCircle },
  { id: 'discussions', label: 'Discussions', icon: MessageSquare },
  { id: 'commits', label: 'Commits', icon: History },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export function RepositoryPage() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const repository = mockRepositories.find((r) => r.id === id) || mockRepositories[0];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 pt-16">
      {/* Header */}
      <div className="bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400 mb-4">
            <Link to="/home" className="hover:text-neutral-700 dark:hover:text-neutral-200">
              Repositories
            </Link>
            <ChevronLeft className="w-4 h-4 rotate-180" />
            <span className="text-neutral-900 dark:text-white">{repository.owner}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
                  {repository.owner}/{repository.name}
                </h1>
                <Badge variant="primary" size="sm">
                  Public
                </Badge>
              </div>
              <p className="text-neutral-600 dark:text-neutral-400 mt-2 max-w-2xl">
                {repository.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-3">
                {repository.tags.map((tag) => (
                  <Badge key={tag} variant="default" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="secondary" leftIcon={<Star className="w-4 h-4" />}>
                Star
                <span className="ml-1 text-neutral-500 dark:text-neutral-400">
                  {repository.stars.toLocaleString()}
                </span>
              </Button>
              <Button variant="secondary" leftIcon={<GitFork className="w-4 h-4" />}>
                Fork
                <span className="ml-1 text-neutral-500 dark:text-neutral-400">
                  {repository.forks.toLocaleString()}
                </span>
              </Button>
              <Button
                variant="ghost"
                className="w-10 h-10 p-0"
                leftIcon={<Settings className="w-5 h-5" />}
              />
              <a
                href={`https://github.com/${repository.owner}/${repository.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-sm font-medium px-4 py-2 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-800">
            <StatItem
              icon={<Star className="w-4 h-4" />}
              label="Stars"
              value={repository.stars.toLocaleString()}
            />
            <StatItem
              icon={<GitFork className="w-4 h-4" />}
              label="Forks"
              value={repository.forks.toLocaleString()}
            />
            <StatItem
              icon={<GitPullRequest className="w-4 h-4" />}
              label="Pull Requests"
              value={repository.pullRequests}
            />
            <StatItem
              icon={<AlertCircle className="w-4 h-4" />}
              label="Issues"
              value={repository.openIssues}
            />
            <StatItem
              icon={<MessageSquare className="w-4 h-4" />}
              label="Discussions"
              value={mockChannels.reduce((sum, ch) => sum + ch.messageCount, 0).toLocaleString()}
            />
            <StatItem
              icon={<Eye className="w-4 h-4" />}
              label="Rating"
              value={`${repository.rating}/5`}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1 overflow-x-auto py-2 no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={clsx(
                  'flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap',
                  activeTab === tab.id
                    ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800/50'
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {tab.id === 'pull-requests' && repository.pullRequests > 0 && (
                  <Badge variant="primary" size="sm">
                    {mockPullRequests.filter((pr) => pr.status === 'open').length}
                  </Badge>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <RepositoryOverview repository={repository} />
        )}
        {activeTab === 'code' && (
          <RepositoryCode />
        )}
        {activeTab === 'ai-chat' && (
          <RepositoryAIChat repository={repository} />
        )}
        {activeTab === 'pull-requests' && (
          <RepositoryPullRequests pullRequests={mockPullRequests} />
        )}
        {activeTab === 'issues' && (
          <RepositoryIssues />
        )}
        {activeTab === 'discussions' && (
          <RepositoryDiscussions channels={mockChannels} messages={mockMessages} />
        )}
        {activeTab === 'commits' && (
          <RepositoryCommits commits={mockCommits} />
        )}
        {activeTab === 'analytics' && (
          <RepositoryAnalytics repository={repository} />
        )}
      </div>
    </div>
  );
}

function StatItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-neutral-400 dark:text-neutral-500">{icon}</span>
      <span className="text-sm text-neutral-600 dark:text-neutral-400">{label}:</span>
      <span className="text-sm font-medium text-neutral-900 dark:text-white">{value}</span>
    </div>
  );
}

function RepositoryCode() {
  const files = [
    { name: 'src/index.ts', type: 'ts', size: '2.4 KB' },
    { name: 'src/utils/helpers.ts', type: 'ts', size: '1.2 KB' },
    { name: 'src/components/App.tsx', type: 'tsx', size: '3.8 KB' },
    { name: 'src/hooks/useAuth.ts', type: 'ts', size: '1.1 KB' },
    { name: 'package.json', type: 'json', size: '0.9 KB' },
    { name: 'README.md', type: 'md', size: '4.2 KB' },
    { name: 'tsconfig.json', type: 'json', size: '0.5 KB' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* File Tree */}
      <Card variant="default" padding="none" className="lg:col-span-1">
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-800">
          <h3 className="font-semibold text-neutral-900 dark:text-white text-sm">
            Files
          </h3>
        </div>
        <div className="p-2">
          {files.map((file) => (
            <button
              key={file.name}
              className="w-full flex items-center justify-between px-2 py-1.5 text-sm rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <span className="truncate text-neutral-700 dark:text-neutral-300">
                {file.name}
              </span>
              <span className="text-neutral-400 dark:text-neutral-500 text-xs">
                {file.size}
              </span>
            </button>
          ))}
        </div>
      </Card>

      {/* Code Preview */}
      <Card variant="default" padding="none" className="lg:col-span-3 overflow-hidden">
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
          <h3 className="font-medium text-neutral-900 dark:text-white text-sm">
            src/index.ts
          </h3>
          <Badge variant="default" size="sm">TypeScript</Badge>
        </div>
        <div className="p-4 bg-neutral-50 dark:bg-neutral-900 font-mono text-sm overflow-x-auto">
          <pre className="text-neutral-800 dark:text-neutral-200">
{`import { createApp } from './app';
import { initializeStore } from './store';

async function main() {
  const store = await initializeStore();
  const app = createApp(store);

  app.mount('#root');

  if (import.meta.env.DEV) {
    console.log('Development mode enabled');
  }
}

main().catch(console.error);`}
          </pre>
        </div>
      </Card>
    </div>
  );
}

function RepositoryIssues() {
  const issues = [
    { id: 1, title: 'Bug: Memory leak in event listener', author: 'user1', status: 'open', labels: ['bug', 'high priority'], comments: 12 },
    { id: 2, title: 'Feature: Add dark mode support', author: 'user2', status: 'open', labels: ['enhancement'], comments: 8 },
    { id: 3, title: 'Docs: Update API reference', author: 'user3', status: 'closed', labels: ['documentation'], comments: 3 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
          Issues
        </h2>
        <Button variant="primary" size="sm">New Issue</Button>
      </div>

      <div className="space-y-3">
        {issues.map((issue) => (
          <Card key={issue.id} variant="default" padding="md" className="hover:border-primary-200 dark:hover:border-primary-800 transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className={clsx(
                'w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
                issue.status === 'open' ? 'bg-success-100 dark:bg-success-900/30' : 'bg-neutral-200 dark:bg-neutral-700'
              )}>
                <AlertCircle className={clsx(
                  'w-3 h-3',
                  issue.status === 'open' ? 'text-success-600 dark:text-success-400' : 'text-neutral-500'
                )} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-neutral-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400">
                  {issue.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  {issue.labels.map((label) => (
                    <Badge key={label} variant="default" size="sm">{label}</Badge>
                  ))}
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2">
                  #{issue.id} opened by {issue.author} • {issue.comments} comments
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}