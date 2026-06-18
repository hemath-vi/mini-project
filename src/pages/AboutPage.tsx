import { motion } from 'framer-motion';
import { Target, Users, Heart, Lightbulb, ShieldCheck, TrendingUp, Globe } from 'lucide-react';
import { Card } from '../components/ui';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export function AboutPage() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl font-bold text-neutral-900 dark:text-white mb-6"
          >
            About OpenSource Nexus
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="max-w-3xl mx-auto text-xl text-neutral-600 dark:text-neutral-400"
          >
            We're on a mission to improve open-source collaboration through AI-assisted
            understanding and community-driven development.
          </motion.p>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mb-24"
        >
          <Card variant="default" padding="lg" className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20">
            <motion.div variants={fadeInUp} className="text-left flex flex-col items-start">
              <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
                Our Mission
              </h2>
              <p className="max-w-2xl text-neutral-600 dark:text-neutral-400 text-left">
                Open source is the backbone of modern software development, yet contributing remains
                challenging. We believe AI can bridge the gap between massive codebases and eager
                contributors, making open source more accessible, collaborative, and impactful for everyone.
              </p>
            </motion.div>
          </Card>
        </motion.div>

        {/* Values */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mb-24"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl font-bold text-neutral-900 dark:text-white text-center mb-12"
          >
            Our Values
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value) => (
              <motion.div key={value.title} variants={fadeInUp}>
                <Card variant="default" padding="lg" className="h-full">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mb-24"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl font-bold text-neutral-900 dark:text-white text-center mb-12"
          >
            Meet the Team
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {team.slice(0, 3).map((member) => (
              <motion.div key={member.name} variants={fadeInUp}>
                <Card variant="default" padding="lg" className="text-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="font-semibold text-neutral-900 dark:text-white">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary-600 dark:text-primary-400 mb-2">
                    {member.role}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Pushing the boundaries of AI to solve real problems for developers.',
  },
  {
    icon: Heart,
    title: 'Community First',
    description: 'Everything we build serves the open-source community first.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust & Quality',
    description: 'Ensuring every contribution is meaningful and transparent.',
  },
  {
    icon: Users,
    title: 'Inclusivity',
    description: 'Making open source accessible to everyone, regardless of experience.',
  },
  {
    icon: TrendingUp,
    title: 'Continuous Improvement',
    description: 'Constantly learning from our community to build better tools.',
  },
  {
    icon: Globe,
    title: 'Global Impact',
    description: 'Empowering developers worldwide to build better software.',
  },
];

const team = [
  {
    name: 'Anirudh',
    role: 'Backend Engineer & Co-founder',
    image: 'https://i.pinimg.com/736x/74/e3/79/74e37971575f36d8dcb7e29bea1a66c4.jpg',
  },
  {
    name: 'Hemanth Viyyapu',
    role: 'Frontend Engineer & Co-founder',
    image: 'https://i.pinimg.com/1200x/3e/34/3d/3e343d2eb33e52053c57108c2576e44b.jpg',
  },
  {
    name: 'Divya',
    role: 'Backend Engineer & Co-founder',
    image: 'https://i.pinimg.com/736x/d4/96/c4/d496c4de3ec41044b947943ce6c9df93.jpg',
  },
]; 