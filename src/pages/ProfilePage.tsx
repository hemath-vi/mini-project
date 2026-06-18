import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, FileCode, Star, MapPin, Building, Link as LinkIcon, BookMarked, Activity } from 'lucide-react';
import { clsx } from 'clsx';
import { Button, Badge, Avatar } from '../components/ui';
import { mockUsers, mockRepositories, mockBookmarkCollections } from '../data/mockData';

const tabs = [
  { id: 'overview', label: 'Overview', icon: Activity },
  { id: 'repositories', label: 'Repositories', icon: FileCode },
  { id: 'bookmarks', label: 'Bookmarks', icon: BookMarked },
];

export function ProfilePage() {
  const user = mockUsers[0];
  const [activeTab, setActiveTab] = useState('overview');

  // Dummy contribution array for the graph (365 days)
  const contributionGraph = Array.from({ length: 365 }, () => Math.floor(Math.random() * 4));

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="w-full md:w-1/4 flex flex-col gap-4">
            <Avatar src={user.avatar} alt={user.username} className="w-64 h-64 mx-auto md:mx-0 rounded-full border border-neutral-200 dark:border-neutral-800" />
            
            <div>
              <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">{user.username}</h1>
              <p className="text-xl text-neutral-500 dark:text-neutral-400 font-light">Software Engineer</p>
            </div>
            
            <div className="flex flex-col gap-2">
              <Button variant="primary" className="w-full">Follow</Button>
            </div>
            
            <p className="text-neutral-700 dark:text-neutral-300 text-sm mt-2">{user.bio}</p>
            
            <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400 mt-2">
              <span className="flex items-center gap-1 hover:text-primary-600 cursor-pointer">
                <Users className="w-4 h-4" /> <b>1.2k</b> followers
              </span>
              <span className="hover:text-primary-600 cursor-pointer"><b>45</b> following</span>
            </div>
            
            <div className="flex flex-col gap-2 text-sm text-neutral-600 dark:text-neutral-400 mt-4 border-t border-neutral-200 dark:border-neutral-800 pt-4">
              <span className="flex items-center gap-2"><Building className="w-4 h-4" /> OpenSource Nexus</span>
              <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> San Francisco, CA</span>
              {user.githubUrl && (
                <a href={user.githubUrl} className="flex items-center gap-2 hover:text-primary-500">
                  <LinkIcon className="w-4 h-4" /> {user.githubUrl.replace('https://', '')}
                </a>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="w-full md:w-3/4">
            <nav className="flex gap-4 border-b border-neutral-200 dark:border-neutral-800 mb-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={clsx(
                    'flex items-center gap-2 px-1 py-3 text-sm font-medium transition-colors border-b-2',
                    activeTab === tab.id
                      ? 'border-primary-500 text-neutral-900 dark:text-white'
                      : 'border-transparent text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                  )}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </nav>

            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium mb-3 text-neutral-900 dark:text-white">Popular repositories</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {mockRepositories.slice(0, 4).map((repo) => (
                      <div key={repo.id} className="border border-neutral-200 dark:border-neutral-800 rounded-lg p-4 bg-neutral-50 dark:bg-neutral-900/50">
                        <Link to={`/repository/${repo.id}`} className="font-semibold text-primary-600 dark:text-primary-400 hover:underline">{repo.name}</Link>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 mb-3 line-clamp-2">{repo.description}</p>
                        <div className="flex items-center gap-3 text-xs text-neutral-500">
                          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-400"></span> JS</span>
                          <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {repo.stars}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-3 text-neutral-900 dark:text-white">1,432 contributions in the last year</h3>
                  <div className="border border-neutral-200 dark:border-neutral-800 rounded-lg p-4 bg-neutral-50 dark:bg-neutral-900/50 overflow-x-auto">
                    <div className="grid grid-flow-col gap-1" style={{ gridTemplateRows: 'repeat(7, 1fr)' }}>
                      {contributionGraph.map((level, i) => (
                        <div key={i} className={clsx(
                          'w-3 h-3 rounded-sm',
                          level === 0 ? 'bg-neutral-200 dark:bg-neutral-800' :
                          level === 1 ? 'bg-success-300 dark:bg-success-900' :
                          level === 2 ? 'bg-success-400 dark:bg-success-700' :
                          'bg-success-500 dark:bg-success-500'
                        )} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'bookmarks' && (
              <div className="space-y-4">
                {mockBookmarkCollections.map((collection) => (
                   <div key={collection.id} className="border border-neutral-200 dark:border-neutral-800 rounded-lg p-4 bg-neutral-50 dark:bg-neutral-900/50">
                      <h4 className="font-semibold text-neutral-900 dark:text-white flex items-center gap-2"><BookMarked className="w-4 h-4 text-primary-500"/> {collection.name}</h4>
                      <div className="mt-3 space-y-2">
                        {collection.repositories.map(repo => (
                          <Link key={repo.id} to={`/repository/${repo.id}`} className="block text-sm text-primary-600 dark:text-primary-400 hover:underline">
                            {repo.owner}/{repo.name}
                          </Link>
                        ))}
                      </div>
                   </div>
                ))}
              </div>
            )}
            
            {/* Repositories tab logic could go here similarly... */}
          </div>
        </div>
      </div>
    </div>
  );
}