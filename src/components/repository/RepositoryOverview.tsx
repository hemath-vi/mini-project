import { File, Folder, Clock } from 'lucide-react';
import type { Repository } from '../../types';

interface RepositoryOverviewProps {
  repository: Repository;
}

export function RepositoryOverview({ repository }: RepositoryOverviewProps) {
  // Mock File Tree
  const fileTree = [
    { name: 'src', type: 'folder', message: 'Add new components', date: '5 hours ago' },
    { name: 'public', type: 'folder', message: 'Update favicon', date: '1 month ago' },
    { name: 'package.json', type: 'file', message: 'Bump dependencies', date: '5 hours ago' },
    { name: 'README.md', type: 'file', message: 'Update instructions', date: '1 week ago' },
  ];

  const recentActivity = [
    { type: 'commit', title: 'fix: resolve race condition', author: 'Mike Johnson', time: '1 day ago' },
    { type: 'pr', title: 'Add new feature flags', author: 'Emily Park', time: '2 days ago' },
  ];

  return (
    <div className="max-w-4xl space-y-8">
      {/* 1. Code Explorer */}
      <div className="border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden bg-white dark:bg-neutral-900/50">
        <div className="flex items-center justify-between bg-neutral-50 dark:bg-neutral-800/50 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-3 text-sm">
            <span className="font-semibold text-neutral-900 dark:text-white">developer-vi</span>
            <span className="text-neutral-500">Add new components</span>
          </div>
          <div className="text-sm text-neutral-500 font-mono">f8a93c1</div>
        </div>
        <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
          {fileTree.map((item, index) => (
            <div key={index} className="flex items-center justify-between px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 cursor-pointer">
              <div className="flex items-center gap-3 w-1/3">
                {item.type === 'folder' ? <Folder className="w-5 h-5 text-blue-500 fill-blue-500/20" /> : <File className="w-5 h-5 text-neutral-400" />}
                <span className="text-sm font-medium text-neutral-900 dark:text-neutral-200">{item.name}</span>
              </div>
              <div className="w-1/3 text-sm text-neutral-500 truncate hidden sm:block">{item.message}</div>
              <div className="w-1/4 text-sm text-neutral-500 text-right">{item.date}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. About / Readme Equivalent */}
      <div className="border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900/50">
        <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/50">
           <h3 className="text-sm font-semibold text-neutral-900 dark:text-white flex items-center gap-2"><File className="w-4 h-4"/> README.md</h3>
        </div>
        <div className="p-6 prose dark:prose-invert max-w-none text-sm">
          <h1>{repository.name}</h1>
          <p>{repository.description}</p>
          <h3>Getting Started</h3>
          <pre><code>npm install
npm run dev</code></pre>
        </div>
      </div>

      {/* 3. Activity */}
      <div className="border border-neutral-200 dark:border-neutral-800 rounded-lg p-6 bg-white dark:bg-neutral-900/50">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-white mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivity.map((activity, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-primary-500"></div>
              <div>
                <p className="text-sm font-medium text-neutral-900 dark:text-white">{activity.title}</p>
                <p className="text-xs text-neutral-500">by {activity.author} • {activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}