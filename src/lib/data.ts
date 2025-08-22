import type { Service, Product, TeamMember, Job } from './types';
import { Gamepad2, Cpu, Bot, Heart, Shield, Rocket, Lightbulb, Users, Target } from 'lucide-react';

export const services: Service[] = [
  {
    title: 'Game Development',
    slug: 'game-development',
    description: 'Creating immersive and engaging gaming experiences across all platforms.',
    longDescription: 'From concept to launch, our team handles every aspect of game development. We specialize in creating captivating worlds, engaging gameplay mechanics, and stunning visuals that keep players coming back for more. We work with the latest engines like Unity and Unreal to deliver high-performance games on PC, console, and mobile.',
    icon: Gamepad2,
    image: 'https://placehold.co/1200x600.png',
    dataAiHint: 'game development studio',
    benefits: [
      { title: 'Cross-Platform', description: 'Reach a wider audience with games optimized for PC, console, and mobile devices.', icon: Lightbulb },
      { title: 'Engaging Mechanics', description: 'Design of innovative gameplay loops that are both fun and rewarding.', icon: Users },
      { title: 'Full-Cycle Development', description: 'Comprehensive support from initial concept and design to post-launch updates.', icon: Target },
    ],
    useCases: [
      { title: 'Indie Games', description: 'Bringing unique artistic visions to life for independent creators.', icon: Heart },
      { title: 'AAA Titles', description: 'Co-development and support for large-scale, high-fidelity gaming projects.', icon: Shield },
      { title: 'Mobile Gaming', description: 'Crafting addictive and polished games for iOS and Android platforms.', icon: Rocket },
    ],
  },
  {
    title: 'Simulations',
    slug: 'simulations',
    description: 'Building realistic and accurate simulations for training and research.',
    longDescription: 'We develop high-fidelity simulations that provide realistic, interactive environments for training, analysis, and research. Our expertise spans across industries including aerospace, defense, and healthcare, delivering solutions that improve safety, reduce costs, and enhance learning outcomes.',
    icon: Cpu,
    image: 'https://placehold.co/1200x600.png',
    dataAiHint: 'flight simulator cockpit',
    benefits: [
      { title: 'Realistic Environments', description: 'High-fidelity models and physics for immersive and accurate training.', icon: Lightbulb },
      { title: 'Cost-Effective Training', description: 'Reduce the need for expensive physical equipment and facilities.', icon: Users },
      { title: 'Safe & Controlled', description: 'Practice complex or dangerous scenarios in a risk-free virtual setting.', icon: Target },
    ],
    useCases: [
        { title: 'Flight Simulators', description: 'Pilot training systems with realistic aerodynamics and weather conditions.', icon: Heart },
        { title: 'Medical Training', description: 'Surgical and procedural simulations for healthcare professionals.', icon: Shield },
        { title: 'Industrial Operations', description: 'Virtual models of complex machinery for operator training.', icon: Rocket },
    ],
  },
  {
    title: 'AI Solutions',
    slug: 'ai-solutions',
    description: 'Implementing intelligent systems to solve complex business problems.',
    longDescription: 'We harness the power of artificial intelligence and machine learning to build custom solutions that drive efficiency, unlock insights, and create new opportunities. From intelligent NPCs in games to predictive analytics for business, our AI expertise is at the forefront of innovation.',
    icon: Bot,
    image: 'https://placehold.co/1200x600.png',
    dataAiHint: 'ai robot illustration',
    benefits: [
        { title: 'Intelligent Automation', description: 'Automate repetitive tasks and streamline complex workflows.', icon: Lightbulb },
        { title: 'Data-Driven Insights', description: 'Leverage machine learning to uncover patterns and predict outcomes.', icon: Users },
        { title: 'Enhanced Experiences', description: 'Create adaptive and personalized user experiences in any application.', icon: Target },
    ],
    useCases: [
        { title: 'Smart NPCs', description: 'Creating dynamic and believable non-player characters for games.', icon: Heart },
        { title: 'Predictive Analytics', description: 'Building models to forecast trends and inform business strategy.', icon: Shield },
        { title: 'Natural Language Processing', description: 'Developing systems that understand and process human language.', icon: Rocket },
    ],
  },
];

export const products: Product[] = [
    { name: 'Project Nebula', slug: 'project-nebula', description: 'An open-world space exploration RPG with a dynamic, player-driven economy.', image: 'https://placehold.co/600x400.png', dataAiHint: 'space exploration game' },
    { name: 'SimuTrain VR', slug: 'simutrain-vr', description: 'A versatile VR platform for high-risk industrial and emergency response training.', image: 'https://placehold.co/600x400.png', dataAiHint: 'vr training simulation' },
    { name: 'Cognito AI Engine', slug: 'cognito-ai-engine', description: 'A plug-and-play AI toolkit for creating intelligent, adaptive NPCs in Unity.', image: 'https://placehold.co/600x400.png', dataAiHint: 'ai character design' },
    { name: 'Chrono Rift', slug: 'chrono-rift', description: 'A fast-paced, competitive multiplayer arena shooter with time-bending mechanics.', image: 'https://placehold.co/600x400.png', dataAiHint: 'sci-fi action shooter' },
    { name: 'MedSim Labs', slug: 'medsim-labs', description: 'A suite of realistic surgical simulation modules for medical students.', image: 'https://placehold.co/600x400.png', dataAiHint: 'medical simulation lab' },
    { name: 'Echoes of Valor', slug: 'echoes-of-valor', description: 'A narrative-driven historical strategy game set in the ancient world.', image: 'https://placehold.co/600x400.png', dataAiHint: 'historical strategy game' },
];

export const team: TeamMember[] = [
    { name: 'Dr. Aris Thorne', role: 'Founder & CEO', avatar: 'https://placehold.co/100x100.png', dataAiHint: 'male ceo' },
    { name: 'Jasmine Elara', role: 'Head of Game Development', avatar: 'https://placehold.co/100x100.png', dataAiHint: 'female developer' },
    { name: 'Kaelen Vance', role: 'Lead AI Researcher', avatar: 'https://placehold.co/100x100.png', dataAiHint: 'male scientist' },
    { name: 'Seraphina Lin', role: 'Director of Simulations', avatar: 'https://placehold.co/100x100.png', dataAiHint: 'female director' },
    { name: 'Orion Rex', role: 'Chief Technology Officer', avatar: 'https://placehold.co/100x100.png', dataAiHint: 'male engineer' },
    { name: 'Lyra Chen', role: 'Head of Product', avatar: 'https://placehold.co/100x100.png', dataAiHint: 'female executive' },
];

export const jobs: Job[] = [
  {
    id: 'gd-001',
    title: 'Senior Gameplay Engineer',
    location: 'Remote',
    type: 'Full-time',
    description: 'We are seeking a Senior Gameplay Engineer to architect and implement core gameplay systems for our upcoming AAA title. You will work closely with designers and artists to create a fun and engaging player experience.',
    requirements: [
      '5+ years of experience in gameplay programming',
      'Expertise in C++ and Unreal Engine 4/5',
      'Strong understanding of game architecture and design patterns',
      'Experience with multiplayer game development',
    ],
  },
  {
    id: 'ai-001',
    title: 'Machine Learning Engineer',
    location: 'San Francisco, CA',
    type: 'Full-time',
    description: 'Join our AI team to develop and deploy machine learning models that power intelligent features in our games and simulations. You will be responsible for the full lifecycle of model development, from data collection to deployment.',
    requirements: [
      '3+ years of experience in ML engineering',
      'Proficiency in Python and ML frameworks (TensorFlow, PyTorch)',
      'Experience with data pipelines and MLOps',
      'Strong background in mathematics and statistics',
    ],
  },
  {
    id: 'sim-001',
    title: '3D Simulation Artist',
    location: 'Remote',
    type: 'Contract',
    description: 'We are looking for a talented 3D Artist to create high-quality, realistic assets for our training simulations. You will be responsible for modeling, texturing, and optimizing assets for real-time performance.',
    requirements: [
      'Portfolio demonstrating high-quality 3D modeling and texturing',
      'Proficiency in Blender, Maya, or 3ds Max and Substance Painter',
      'Experience with PBR workflows',
      'Strong attention to detail and realism',
    ],
  },
];
