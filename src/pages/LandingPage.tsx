import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Github,
  Search,
  Bot,
  MessageSquare,
  GitPullRequest,
  BarChart3,
  Shield,
  Users,
  Code,
  Zap,
  ArrowRight,
  Check,
  ChevronRight,
} from 'lucide-react';
import { Button, Card } from '../components/ui';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export function LandingPage() {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <HowItWorks />
      <CTASection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 pb-24">
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-950 dark:to-neutral-900" />
      <div className="absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_1px_1px,rgba(239,68,68,0.05)_1px,transparent_0)] bg-[length:20px_20px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 dark:bg-primary-900/20 rounded-full text-sm font-medium text-primary-600 dark:text-primary-400"
          >
            <Zap className="w-4 h-4" />
            A better way to contribute to open-source
          </motion.div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Understand Any Repository
            <br />
            <span className="bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">
              in Minutes
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-neutral-600 dark:text-neutral-300">
            AI-powered repository intelligence, contribution analysis, discussions, and
            collaboration built specifically for open source communities.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/home">
              <Button variant="primary" size="lg" className="min-w-[200px]">
                Explore Repositories
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-16 pt-8"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
              {[
                { icon: Github, label: 'Repository', color: 'bg-neutral-800' },
                { icon: Bot, label: 'AI Analysis', color: 'bg-primary-500' },
                { icon: Search, label: 'RAG Knowledge', color: 'bg-accent-500' },
                { icon: MessageSquare, label: 'Collaboration', color: 'bg-success-500' },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center shadow-lg`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-sm font-medium text-neutral-600 dark:text-neutral-300">
                      {item.label}
                    </span>
                  </div>
                  {index < 3 && (
                    <ChevronRight className="hidden sm:block w-5 h-5 text-neutral-300 dark:text-neutral-700" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-neutral-900 to-transparent" />
    </section>
  );
}

function ProblemSection() {
  const problems = [
    {
      icon: Code,
      title: 'Massive Codebases',
      description: 'Millions of lines of code make understanding repositories nearly impossible for new contributors.',
      stat: '2M+',
      statLabel: 'Lines in avg. popular repo',
    },
    {
      icon: Users,
      title: 'Difficult Onboarding',
      description: 'New contributors take weeks to understand project architecture and conventions.',
      stat: '4+ weeks',
      statLabel: 'To become productive',
    },
    {
      icon: Shield,
      title: 'AI-Generated Spam',
      description: 'Low-quality, AI-generated pull requests overwhelm maintainers.',
      stat: '73%',
      statLabel: 'Increase in spam PRs',
    },
    {
      icon: MessageSquare,
      title: 'Knowledge Fragmentation',
      description: 'Critical information scattered across issues, docs, wiki, and discussions.',
      stat: '5+',
      statLabel: 'Different places for docs',
    },
  ];

  return (
    <section className="py-24 bg-neutral-50 dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Open Source Has a Problem
          </motion.h2>
          <motion.p variants={fadeInUp} className="max-w-2xl mx-auto text-lg text-neutral-600 dark:text-neutral-400">
            Contributing to open source shouldn't require months of context building
          </motion.p>
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {problems.map((problem) => (
            <motion.div key={problem.title} variants={fadeInUp}>
              <Card variant="bordered" padding="lg" className="h-full hover:border-primary-200 dark:hover:border-primary-800 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <problem.icon className="w-6 h-6 text-red-600 dark:text-red-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                      {problem.title}
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                      {problem.description}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                      {problem.stat}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                      {problem.statLabel}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SolutionSection() {
  const steps = [
    { label: 'Repository Added', icon: Github },
    { label: 'AI Analysis', icon: Bot },
    { label: 'RAG Creation', icon: Search },
    { label: 'Discussion Channels', icon: MessageSquare },
    { label: 'Quality Scoring', icon: BarChart3 },
    { label: 'Better Collaboration', icon: Users },
  ];

  return (
    <section className="py-24 bg-white dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            The Solution: AI-Powered Community Intelligence
          </motion.h2>
          <motion.p variants={fadeInUp} className="max-w-2xl mx-auto text-lg text-neutral-600 dark:text-neutral-400">
            From repository to thriving community in a streamlined workflow
          </motion.p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2 px-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center"
            >
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <span className="mt-3 text-sm font-medium text-neutral-700 dark:text-neutral-300 text-center">
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block w-12 lg:w-20 h-0.5 bg-gradient-to-r from-primary-500/50 to-primary-500 mx-2" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: MessageSquare,
      title: 'Repository RAG Chat',
      description: 'Ask questions about any repository and get instant, context-aware answers.',
    },
    {
      icon: BarChart3,
      title: 'Contribution Scoring',
      description: 'Measure the real impact of contributions with AI-powered quality metrics.',
    },
    {
      icon: GitPullRequest,
      title: 'Pull Request Intelligence',
      description: 'Deep analysis of every PR with risk assessment and impact prediction.',
    },
    {
      icon: Code,
      title: 'Commit Quality Analysis',
      description: 'Understand the architecture, security, and documentation impact of commits.',
    },
    {
      icon: Shield,
      title: 'AI Content Detection',
      description: 'Identify and filter low-quality AI-generated submissions automatically.',
    },
    {
      icon: Users,
      title: 'Repository Discussions',
      description: 'Discord-style channels for real-time community collaboration.',
    },
  ];

  return (
    <section className="py-24 bg-neutral-50 dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Everything You Need for Open Source
          </motion.h2>
          <motion.p variants={fadeInUp} className="max-w-2xl mx-auto text-lg text-neutral-600 dark:text-neutral-400">
            Powerful features designed to streamline open source collaboration
          </motion.p>
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={fadeInUp}>
              <Card variant="hoverable" padding="lg" className="h-full group">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-500 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary-600 dark:text-primary-400 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      step: 1,
      title: 'Import Repository',
      description: 'Connect any GitHub repository in seconds with one click.',
    },
    {
      step: 2,
      title: 'Repository Processing',
      description: 'AI analyzes code structure, dependencies, and patterns.',
    },
    {
      step: 3,
      title: 'RAG Creation',
      description: 'Build a searchable knowledge base from the codebase.',
    },
    {
      step: 4,
      title: 'Community Activation',
      description: 'Discussion channels and collaboration tools go live.',
    },
    {
      step: 5,
      title: 'Quality Management',
      description: 'Start managing contributions with AI-powered insights.',
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            How It Works
          </motion.h2>
          <motion.p variants={fadeInUp} className="max-w-2xl mx-auto text-lg text-neutral-600 dark:text-neutral-400">
            Get started in minutes, not weeks
          </motion.p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-primary-500/20 -translate-x-1/2" />
          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <Card variant="elevated" padding="lg" className="inline-block">
                    <div className={`flex items-center gap-3 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>
                      <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold">
                        {step.step}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                          {step.title}
                        </h3>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
                <div className="hidden lg:flex items-center justify-center w-8 h-8 bg-primary-500 rounded-full border-4 border-white dark:border-neutral-900 z-10" />
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-white dark:bg-neutral-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white">
            Ready to Transform Your Open Source Experience?
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Join thousands of communities already using OpenSource Nexus to build better software together.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup">
              <Button variant="primary" size="lg" className="min-w-[200px]">
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="flex items-center justify-center gap-6 text-sm text-neutral-500 dark:text-neutral-400">
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-success-500" />
              Free for public repos
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-success-500" />
              No credit card required
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-success-500" />
              Setup in 2 minutes
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}