import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  TrendingUp,
  Activity,
  Star,
  ChevronUp,
  ChevronDown,
  Bookmark,
  Share2,
  X,
  Filter,
} from 'lucide-react';
import { clsx } from 'clsx';
import { Button, Input, Card, Badge, Avatar, Select } from '../components/ui';
import { mockRepositories, mockUsers, languageColors } from '../data/mockData';
import type { Repository } from '../types';

const sortOptions = [
  { value: 'trending', label: 'Trending' },
  { value: 'new', label: 'New' },
  { value: 'active', label: 'Most Active' },
  { value: 'rated', label: 'Highest Rated' },
  { value: 'updated', label: 'Recently Updated' },
];

const categories = [
  'All',
  'Machine Learning',
  'Frontend',
  'Backend',
  'DevOps',
  'Mobile',
  'Security',
  'Data Science',
];

const languages = [
  'All',
  'JavaScript',
  'TypeScript',
  'Python',
  'Rust',
  'Go',
  'Java',
  'C++',
];

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('trending');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filteredRepos = mockRepositories.filter((repo) => {
    const matchesSearch =
      repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.owner.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' ||
      repo.tags.some((tag) => tag.toLowerCase().includes(selectedCategory.toLowerCase()));
    const matchesLanguage = selectedLanguage === 'All' || repo.language === selectedLanguage;
    return matchesSearch && matchesCategory && matchesLanguage;
  });

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search and Filter Bar */}
        <div className="sticky top-16 z-40 bg-neutral-50 dark:bg-neutral-950 py-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search repositories, owners, topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search className="w-5 h-5" />}
                className="bg-white dark:bg-neutral-900"
              />
            </div>
            <div className="flex gap-2">
              <Select
                options={sortOptions}
                value={sortBy}
                onChange={setSortBy}
                className="w-40"
              />
              <Button
                variant="secondary"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                leftIcon={<Filter className="w-4 h-4" />}
                className="lg:hidden"
              >
                Filters
              </Button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Left Sidebar - Visible on lg screens */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <Card variant="default" padding="md" className="sticky top-36">
              <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">
                Categories
              </h3>
              <div className="space-y-1">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={clsx(
                      'w-full text-left px-3 py-2 text-sm rounded-lg transition-colors',
                      selectedCategory === category
                        ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-medium'
                        : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">
                  Languages
                </h3>
                <div className="space-y-1">
                  {languages.map((language) => (
                    <button
                      key={language}
                      onClick={() => setSelectedLanguage(language)}
                      className={clsx(
                        'w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors',
                        selectedLanguage === language
                          ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-medium'
                          : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                      )}
                    >
                      {language !== 'All' && (
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: languageColors[language] || '#ccc' }}
                        />
                      )}
                      {language}
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </aside>

          {/* Mobile Sidebar */}
          <AnimatePresence>
            {isSidebarOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/50 z-50 lg:hidden"
                  onClick={() => setIsSidebarOpen(false)}
                />
                <motion.aside
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  className="fixed left-0 top-0 bottom-0 w-72 bg-white dark:bg-neutral-900 z-50 lg:hidden overflow-y-auto"
                >
                  <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                    <h3 className="font-semibold text-neutral-900 dark:text-white">
                      Filters
                    </h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsSidebarOpen(false)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">
                      Categories
                    </h3>
                    <div className="space-y-1">
                      {categories.map((category) => (
                        <button
                          key={category}
                          onClick={() => {
                            setSelectedCategory(category);
                            setIsSidebarOpen(false);
                          }}
                          className={clsx(
                            'w-full text-left px-3 py-2 text-sm rounded-lg transition-colors',
                            selectedCategory === category
                              ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-medium'
                              : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                          )}
                        >
                          {category}
                        </button>
                      ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                      <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">
                        Languages
                      </h3>
                      <div className="space-y-1">
                        {languages.map((language) => (
                          <button
                            key={language}
                            onClick={() => {
                              setSelectedLanguage(language);
                              setIsSidebarOpen(false);
                            }}
                            className={clsx(
                              'w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors',
                              selectedLanguage === language
                                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-medium'
                                : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                            )}
                          >
                            {language !== 'All' && (
                              <span
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: languageColors[language] || '#ccc' }}
                              />
                            )}
                            {language}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.aside>
              </>
            )}
          </AnimatePresence>

          {/* Main Content - Repository Feed */}
          <main className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {filteredRepos.length} repositories found
              </p>
            </div>

            <div className="space-y-4">
              {filteredRepos.map((repo, index) => (
                <RepositoryCard key={repo.id} repository={repo} index={index} />
              ))}
            </div>
          </main>

          {/* Right Sidebar */}
          <aside className="hidden xl:block w-72 flex-shrink-0">
            <div className="space-y-6 sticky top-36">
              {/* Trending */}
              <Card variant="default" padding="md">
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary-500" />
                  Trending
                </h3>
                <div className="space-y-4">
                  {mockRepositories.slice(0, 3).map((repo, i) => (
                    <Link
                      key={repo.id}
                      to={`/repository/${repo.id}`}
                      className="block group"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-lg font-bold text-neutral-300 dark:text-neutral-600">
                          {i + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-neutral-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 truncate">
                            {repo.owner}/{repo.name}
                          </p>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                            {repo.stars.toLocaleString()} stars
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </Card>

              {/* Top Contributors */}
              <Card variant="default" padding="md">
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">
                  Top Contributors
                </h3>
                <div className="space-y-3">
                  {mockUsers.map((user, i) => (
                    <Link
                      key={user.id}
                      to={`/profile/${user.id}`}
                      className="flex items-center gap-3 group"
                    >
                      <Avatar src={user.avatar} alt={user.username} size="sm" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-neutral-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 truncate">
                          {user.username}
                        </p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                          {user.reputation.toLocaleString()} reputation
                        </p>
                      </div>
                      <Badge variant="default" size="sm">
                        #{i + 1}
                      </Badge>
                    </Link>
                  ))}
                </div>
              </Card>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function RepositoryCard({ repository, index }: { repository: Repository; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(repository.isBookmarked);
  const [vote, setVote] = useState(repository.votes.userVote);

  const handleVote = (type: 'up' | 'down') => {
    if (vote === type) {
      setVote(null);
    } else {
      setVote(type);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card
        variant="default"
        padding="none"
        className="overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="p-5">
          <div className="flex items-start gap-4">
            {/* Vote Button */}
            <div className="flex flex-col items-center pt-1">
              <button
                onClick={() => handleVote('up')}
                className={clsx(
                  'p-1 rounded transition-colors',
                  vote === 'up'
                    ? 'text-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300'
                )}
              >
                <ChevronUp className="w-5 h-5" />
              </button>
              <span className={clsx(
                'text-sm font-medium',
                vote === 'up' ? 'text-primary-500' : vote === 'down' ? 'text-red-500' : 'text-neutral-600 dark:text-neutral-400'
              )}>
                {repository.votes.upvotes + (vote === 'up' ? 1 : 0) - (repository.votes.userVote === 'up' ? 1 : 0) -
                  (vote === 'down' ? 1 : 0) + (repository.votes.userVote === 'down' ? 1 : 0)}
              </span>
              <button
                onClick={() => handleVote('down')}
                className={clsx(
                  'p-1 rounded transition-colors',
                  vote === 'down'
                    ? 'text-red-500 bg-red-50 dark:bg-red-900/20'
                    : 'text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300'
                )}
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Link
                    to={`/repository/${repository.id}`}
                    className="text-lg font-semibold text-neutral-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    {repository.owner}/{repository.name}
                  </Link>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1 line-clamp-2">
                    {repository.description}
                  </p>
                </div>

                {/* Actions */}
                <div className={clsx(
                  'flex items-center gap-2 transition-opacity',
                  isHovered ? 'opacity-100' : 'opacity-0 md:opacity-0'
                )}>
                  <TooltipButton
                    icon={<Bookmark className={clsx('w-4 h-4', isBookmarked && 'fill-primary-500 text-primary-500')} />}
                    label={isBookmarked ? 'Bookmarked' : 'Bookmark'}
                    onClick={() => setIsBookmarked(!isBookmarked)}
                  />
                  <TooltipButton
                    icon={<Share2 className="w-4 h-4" />}
                    label="Share"
                    onClick={() => {}}
                  />
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-3">
                {repository.tags.slice(0, 4).map((tag) => (
                  <Badge key={tag} variant="default" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-4 mt-4 text-sm">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: languageColors[repository.language] || '#ccc' }}
                  />
                  <span className="text-neutral-600 dark:text-neutral-400">{repository.language}</span>
                </div>

                <div className="flex items-center gap-1 text-neutral-600 dark:text-neutral-400">
                  <Star className="w-4 h-4" />
                  {repository.stars.toLocaleString()}
                </div>

                <div className="flex items-center gap-1 text-neutral-600 dark:text-neutral-400">
                  <Activity className="w-4 h-4" />
                  {repository.rating} rating
                </div>

                <div className="text-neutral-500 dark:text-neutral-400">
                  {repository.contributors.toLocaleString()} contributors
                </div>

                <div className="text-neutral-500 dark:text-neutral-400">
                  {repository.openIssues} issues
                </div>
              </div>

              {/* Activity Graph */}
              <div className="mt-4 flex items-end gap-0.5 h-8">
                {repository.activity.map((value, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-primary-200 dark:bg-primary-800/50 rounded-sm hover:bg-primary-400 dark:hover:bg-primary-600 transition-colors"
                    style={{ height: `${(value / Math.max(...repository.activity)) * 100}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function TooltipButton({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors group relative"
    >
      {icon}
      <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        {label}
      </span>
    </motion.button>
  );
}
