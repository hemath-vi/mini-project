import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Github,
  Check,
  Loader2,
  AlertCircle,
  ChevronRight,
  Code,
  Database,
  MessageSquare,
  BarChart3,
  Rocket,
  RefreshCw,
} from 'lucide-react';
import { clsx } from 'clsx';
import { Button, Card, Input } from '../components/ui';

type StepStatus = 'pending' | 'active' | 'completed' | 'failed';

interface Step {
  id: string;
  title: string;
  description: string;
  icon: typeof Github;
  status: StepStatus;
  duration?: number;
}

const initialSteps: Step[] = [
  {
    id: 'connect',
    title: 'Repository Connected',
    description: 'Establishing connection to GitHub',
    icon: Github,
    status: 'pending',
    duration: 2000,
  },
  {
    id: 'analysis',
    title: 'Code Analysis',
    description: 'Scanning repository structure and dependencies',
    icon: Code,
    status: 'pending',
    duration: 5000,
  },
  {
    id: 'mapping',
    title: 'Repository Mapping',
    description: 'Mapping modules, components, and relationships',
    icon: Database,
    status: 'pending',
    duration: 4000,
  },
  {
    id: 'embedding',
    title: 'Embedding Generation',
    description: 'Creating vector embeddings for semantic search',
    icon: BarChart3,
    status: 'pending',
    duration: 6000,
  },
  {
    id: 'rag',
    title: 'RAG Creation',
    description: 'Building retrieval-augmented generation pipeline',
    icon: Database,
    status: 'pending',
    duration: 3000,
  },
  {
    id: 'channels',
    title: 'Discussion Channels',
    description: 'Setting up community discussion channels',
    icon: MessageSquare,
    status: 'pending',
    duration: 2000,
  },
  {
    id: 'publish',
    title: 'Repository Published',
    description: 'Making repository available to community',
    icon: Rocket,
    status: 'pending',
    duration: 1500,
  },
];

export function AddRepositoryPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState<Step[]>(initialSteps);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isFailed, setIsFailed] = useState(false);
  const [repositoryUrl, setRepositoryUrl] = useState('');
  const [isConnected, setIsConnected] = useState(false);

  const startProcess = async () => {
    setIsProcessing(true);
    setIsFailed(false);

    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i);
      setSteps((prev) =>
        prev.map((step, index) => ({
          ...step,
          status: index === i ? 'active' : index < i ? 'completed' : 'pending',
        }))
      );

      // Simulate processing time with potential failure
      await new Promise((resolve) => setTimeout(resolve, steps[i].duration!));

      // Random failure for demo (uncomment to test)
      // if (i === 2 && Math.random() > 0.8) {
      //   setSteps((prev) => prev.map((step, index) => ({
      //     ...step,
      //     status: index === i ? 'failed' : index < i ? 'completed' : 'pending',
      //   })));
      //   setIsFailed(true);
      //   setIsProcessing(false);
      //   return;
      // }

      setSteps((prev) =>
        prev.map((step, index) => ({
          ...step,
          status: index <= i ? 'completed' : 'pending',
        }))
      );
    }

    setIsProcessing(false);

    // Navigate to repository page after completion
    setTimeout(() => {
      navigate('/repository/1');
    }, 1500);
  };

  const handleRetry = () => {
    const failedStepIndex = steps.findIndex((s) => s.status === 'failed');
    if (failedStepIndex !== -1) {
      setSteps((prev) =>
        prev.map((step, index) => ({
          ...step,
          status: index < failedStepIndex ? 'completed' : 'pending',
        }))
      );
      setCurrentStep(failedStepIndex);
      startProcess();
    }
  };

  const handleConnect = () => {
    if (repositoryUrl.trim()) {
      setIsConnected(true);
      startProcess();
    }
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 pt-24">
        <div className="max-w-2xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">
              Add Repository
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400">
              Connect a GitHub repository to enable AI-powered analysis and community collaboration
            </p>
          </motion.div>

          <Card variant="elevated" padding="lg">
            <Input
              label="Repository URL"
              placeholder="https://github.com/owner/repo"
              value={repositoryUrl}
              onChange={(e) => setRepositoryUrl(e.target.value)}
              leftIcon={<Github className="w-5 h-5" />}
              description="Enter the full GitHub URL of the repository you want to add"
            />

            <div className="mt-6 space-y-4">
              <h3 className="text-sm font-medium text-neutral-900 dark:text-white">
                What happens next?
              </h3>
              {initialSteps.map((step) => (
                <div key={step.id} className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-neutral-100 dark:bg-neutral-800 rounded-lg flex items-center justify-center">
                    <step.icon className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                  </div>
                  <div className="flex-1">
                    <span className="text-neutral-900 dark:text-white">{step.title}</span>
                    <span className="text-neutral-500 dark:text-neutral-400 ml-2">
                      {step.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex gap-3">
              <Button
                variant="primary"
                className="flex-1"
                onClick={handleConnect}
                disabled={!repositoryUrl.trim()}
                leftIcon={<Github className="w-5 h-5" />}
              >
                Connect Repository
              </Button>
              <Button variant="secondary" onClick={() => navigate('/home')}>
                Cancel
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 pt-24">
      <div className="max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">
            Setting Up Your Repository
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            This process typically takes 1-2 minutes. Please don't close this page.
          </p>
        </motion.div>

        <Card variant="elevated" padding="lg">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="h-2 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${(steps.filter((s) => s.status === 'completed').length / steps.length) * 100}%`,
                }}
                className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full"
              />
            </div>
            <div className="flex justify-between mt-2 text-sm text-neutral-500 dark:text-neutral-400">
              <span>
                Step {Math.min(currentStep + 1, steps.length)} of {steps.length}
              </span>
              <span>
                {steps.filter((s) => s.status === 'completed').length} completed
              </span>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={clsx(
                  'flex items-center gap-4 p-4 rounded-xl transition-all',
                  step.status === 'active' && 'bg-primary-50 dark:bg-primary-900/20 border-2 border-primary-500',
                  step.status === 'completed' && 'bg-success-50 dark:bg-success-900/20',
                  step.status === 'failed' && 'bg-red-50 dark:bg-red-900/20',
                  step.status === 'pending' && 'bg-neutral-50 dark:bg-neutral-800/50'
                )}
              >
                {/* Status Icon */}
                <div
                  className={clsx(
                    'w-12 h-12 rounded-xl flex items-center justify-center',
                    step.status === 'active' && 'bg-primary-500',
                    step.status === 'completed' && 'bg-success-500',
                    step.status === 'failed' && 'bg-red-500',
                    step.status === 'pending' && 'bg-neutral-200 dark:bg-neutral-700'
                  )}
                >
                  {step.status === 'active' && (
                    <Loader2 className="w-6 h-6 text-white animate-spin" />
                  )}
                  {step.status === 'completed' && (
                    <Check className="w-6 h-6 text-white" />
                  )}
                  {step.status === 'failed' && (
                    <AlertCircle className="w-6 h-6 text-white" />
                  )}
                  {step.status === 'pending' && (
                    <step.icon className="w-6 h-6 text-neutral-400 dark:text-neutral-500" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3
                    className={clsx(
                      'font-medium',
                      step.status === 'active' && 'text-primary-700 dark:text-primary-300',
                      step.status === 'completed' && 'text-success-700 dark:text-success-300',
                      step.status === 'failed' && 'text-red-700 dark:text-red-300',
                      step.status === 'pending' && 'text-neutral-500 dark:text-neutral-400'
                    )}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
                    {step.description}
                  </p>
                </div>

                {/* Arrow */}
                {index < steps.length - 1 && (
                  <ChevronRight
                    className={clsx(
                      'w-5 h-5',
                      step.status === 'completed' ? 'text-success-500' : 'text-neutral-300 dark:text-neutral-600'
                    )}
                  />
                )}
              </motion.div>
            ))}
          </div>

          {/* Actions */}
          {isFailed && (
            <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-xl">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
                <div>
                  <h4 className="font-medium text-red-700 dark:text-red-300">
                    Setup Failed
                  </h4>
                  <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                    Something went wrong during the process. You can retry or contact support.
                  </p>
                </div>
              </div>
              <div className="mt-4 flex gap-3">
                <Button variant="primary" onClick={handleRetry} leftIcon={<RefreshCw className="w-4 h-4" />}>
                  Retry
                </Button>
                <Button variant="secondary" onClick={() => navigate('/home')}>
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {!isFailed && !isProcessing && steps.every((s) => s.status === 'completed') && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-success-50 dark:bg-success-900/20 rounded-xl text-center"
            >
              <Check className="w-12 h-12 text-success-500 mx-auto mb-2" />
              <h4 className="font-medium text-success-700 dark:text-success-300">
                Repository Successfully Added!
              </h4>
              <p className="text-sm text-success-600 dark:text-success-400 mt-1">
                Redirecting to repository page...
              </p>
            </motion.div>
          )}
        </Card>
      </div>
    </div>
  );
}
