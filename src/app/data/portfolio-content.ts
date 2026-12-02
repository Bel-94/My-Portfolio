export interface Project {
  number: string; title: string; category: string; description: string;
  stack: string[]; github: string; article?: string; featured?: string;
}
export const PROJECTS: Project[] = [
  {
    number: '01', title: 'Multi-Region AWS Disaster Recovery Lab', category: 'Cloud infrastructure',
    description: 'A hands-on exploration of AWS disaster recovery patterns, infrastructure automation, recovery planning and DNS failover across regions.',
    stack: ['Terraform', 'ECS', 'RDS PostgreSQL', 'Route 53', 'CloudWatch'],
    github: 'https://github.com/Bel-94/aws-dr-rto-rpo-lab',
    article: 'https://aws.plainenglish.io/i-built-all-four-aws-disaster-recovery-strategies-from-scratch-01e957bdbdca',
    featured: 'Infrastructure · Resilience'
  },
  {
    number: '02', title: 'Smart Inventory Assistant', category: 'Serverless application',
    description: 'A serverless inventory system designed around API-driven workflows, automated infrastructure deployment and operational visibility.',
    stack: ['Terraform', 'Lambda', 'API Gateway', 'DynamoDB', 'GitHub Actions'],
    github: 'https://github.com/Bel-94/Smart-Inventory-Assistant',
    article: 'https://aws.plainenglish.io/from-notebook-to-cloud-how-i-built-a-real-inventory-system-for-kenyan-small-businesses-using-f5650334a91d',
    featured: 'Serverless · Automation'
  },
  {
    number: '03', title: 'FocusFlow AI', category: 'AI-powered application',
    description: 'An AI productivity planner using Amazon Bedrock to help turn tasks into prioritised action plans, supported by a serverless backend.',
    stack: ['Terraform', 'Amazon Bedrock', 'Lambda', 'API Gateway', 'DynamoDB', 'Amplify'],
    github: 'https://github.com/Bel-94/FocusFlow-AI',
    article: 'https://medium.com/aws-in-plain-english/i-built-an-ai-productivity-planner-with-amazon-bedrock-in-one-weekend-a74458f1983e',
    featured: 'Generative AI · AWS'
  }
];

export interface TrainingVideo {
  title: string; event: string; description: string; url: string; kind: string;
}
export const TRAINING_VIDEOS: TrainingVideo[] = [
  {
    title: 'Building Production-Ready Serverless Applications',
    event: 'Kampala DevOps & Cloud Summit · 2026',
    description: 'Engineering lessons that go beyond getting a serverless application to run.',
    url: 'https://www.youtube.com/watch?v=-cA-d3Twt7I&t=34s',
    kind: 'Serverless'
  },
  {
    title: 'Thinking Like a Cloud Architect',
    event: 'Cloud Builders Africa · 2026',
    description: 'A beginner-friendly foundation in cloud architecture and making sound design decisions.',
    url: 'https://drive.google.com/file/d/1-9peXKJ-zVabSkap-UB9p9LiAeN7tp_O/view?usp=sharing',
    kind: 'Cloud fundamentals'
  },
  {
    title: 'Architecting for Business Value',
    event: 'AWS User Group Kenya',
    description: 'Making better cloud decisions using AWS Well-Architected principles.',
    url: 'https://drive.google.com/file/d/19XuYhE2p216YccpqQwQfDBDa3xsQBfcq/view?usp=drive_link',
    kind: 'Architecture'
  }
];
