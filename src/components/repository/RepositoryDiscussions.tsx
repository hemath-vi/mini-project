import { useState } from 'react';
import { motion } from 'framer-motion';
import { Pin, Search, Plus, Send, Smile, MoreHorizontal, Reply } from 'lucide-react';
import { clsx } from 'clsx';
import { Button, Card, Avatar, Input } from '../ui';
import type { DiscussionChannel, DiscussionMessage } from '../../types';

interface RepositoryDiscussionsProps {
  channels: DiscussionChannel[];
  messages: DiscussionMessage[];
}

const channelIcons: Record<string, string> = {
  general: '#',
  issues: '!',
  'feature-requests': '+',
  'bug-reports': '🐛',
  announcements: '📢',
  help: '?',
};

export function RepositoryDiscussions({ channels, messages }: RepositoryDiscussionsProps) {
  const [selectedChannel, setSelectedChannel] = useState(channels[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessage, setNewMessage] = useState('');

  const channelMessages = messages.filter((m) => m.channelId === selectedChannel.id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-300px)] min-h-[500px]">
      {/* Channels Sidebar */}
      <Card variant="default" padding="none" className="lg:col-span-1 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-800">
          <Input
            placeholder="Search channels..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search className="w-4 h-4" />}
            className="text-sm"
          />
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          <div className="mb-4">
            <h3 className="px-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-2">
              Channels
            </h3>
            {channels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => setSelectedChannel(channel)}
                className={clsx(
                  'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors',
                  selectedChannel.id === channel.id
                    ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white'
                    : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/50'
                )}
              >
                <span className="w-6 h-6 flex items-center justify-center bg-neutral-200 dark:bg-neutral-700 rounded text-xs font-medium">
                  {channelIcons[channel.type] || '#'}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{channel.name}</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                    {channel.messageCount} messages
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
          <Button variant="primary" size="sm" className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            New Channel
          </Button>
        </div>
      </Card>

      {/* Messages Area */}
      <Card variant="default" padding="none" className="lg:col-span-3 flex flex-col overflow-hidden">
        {/* Channel Header */}
        <div className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 flex items-center justify-center bg-neutral-200 dark:bg-neutral-700 rounded text-sm font-medium">
              {channelIcons[selectedChannel.type] || '#'}
            </span>
            <div>
              <h2 className="font-semibold text-neutral-900 dark:text-white">
                {selectedChannel.name}
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {selectedChannel.description}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Pin className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Search className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {channelMessages.map((message) => (
            <MessageItem key={message.id} message={message} />
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
          <div className="flex gap-2">
            <div className="flex-1 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-2">
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder={`Message #${selectedChannel.name}`}
                className="w-full bg-transparent resize-none text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none"
                rows={2}
              />
              <div className="flex items-center justify-between pt-2 border-t border-neutral-200 dark:border-neutral-700 mt-2">
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm">
                    <Smile className="w-4 h-4" />
                  </Button>
                </div>
                <Button variant="primary" size="sm" disabled={!newMessage.trim()}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function MessageItem({ message }: { message: DiscussionMessage }) {
  const time = new Date(message.createdAt).toLocaleTimeString();
  const date = new Date(message.createdAt).toLocaleDateString();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={clsx(
        'group relative flex gap-4',
        message.isPinned && 'bg-primary-50/50 dark:bg-primary-900/10 -mx-4 px-4 py-2 rounded-lg'
      )}
    >
      {/* Pin indicator */}
      {message.isPinned && (
        <div className="absolute -top-2 left-8 flex items-center gap-1 px-2 py-0.5 bg-primary-500 text-white text-xs rounded-full">
          <Pin className="w-3 h-3" />
          Pinned
        </div>
      )}

      <Avatar src={message.author.avatar} alt={message.author.username} size="md" />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-medium text-neutral-900 dark:text-white">
            {message.author.username}
          </span>
          <span className="text-xs text-neutral-500 dark:text-neutral-400">
            {date} at {time}
          </span>
        </div>
        <p className="mt-1 text-neutral-700 dark:text-neutral-300">{message.content}</p>

        {/* Reactions */}
        <div className="flex items-center gap-2 mt-2">
          {message.reactions.map((reaction) => (
            <button
              key={reaction.emoji}
              className={clsx(
                'flex items-center gap-1 px-2 py-0.5 text-sm rounded-full transition-colors',
                reaction.userReacted
                  ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700'
              )}
            >
              {reaction.emoji}
              <span>{reaction.count}</span>
            </button>
          ))}
          <button className="p-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Smile className="w-4 h-4 text-neutral-400" />
          </button>
        </div>
      </div>

      {/* Action buttons */}
      <div className="absolute right-0 top-0 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button variant="ghost" size="sm">
          <Reply className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}
