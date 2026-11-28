/**
 * Central presentation content for PITBULL Fitness Club.
 *
 * Everything here is editable demo content: photography, prices, times, coach
 * profiles and member stories are samples for the presentation and must be
 * replaced with club-approved information before publication.
 */

export { siteConfig, contactDetails } from './constants';

export const photo = (id: string, width = 1400, quality = 82) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;

export const imagery = {
  hero: photo('photo-1534438327276-14e5300c3a48', 2400, 86),
  heroBright: photo('photo-1517836357463-d25dfeac3438', 2400, 86),
  heroStrength: photo('photo-1571019613454-1cb2f99b2d8b', 2400, 86),
  heroFunctional: photo('photo-1599058917212-d750089bc07e', 2400, 86),
  heroWide: photo('photo-1605296867304-46d5465a13f1', 2400, 86),
  heroPortrait: photo('photo-1583454110551-21f2fa2afe61', 1400, 85),
  intro: photo('photo-1540497077202-7c8a3999166f', 1700, 85),
  introDetail: photo('photo-1594737625785-a6cbdabd333c', 1200, 82),
  strength: photo('photo-1571019613454-1cb2f99b2d8b', 1400),
  weight: photo('photo-1552674605-db6ffd4facb5', 1400),
  conditioning: photo('photo-1534258936925-c58bed479fcb', 1400),
  cardio: photo('photo-1517649763962-0c623066013b', 1400),
  personal: photo('photo-1554284126-aa88f22d8b74', 1400),
  functional: photo('photo-1599058917212-d750089bc07e', 1400),
  group: photo('photo-1518611012118-696072aa579a', 1400),
  floorWide: photo('photo-1571902943202-507ec2618e8f', 2000),
  floorDetail: photo('photo-1594381898411-846e7d193883', 1200),
  floorAtmosphere: photo('photo-1596357395217-80de13130e92', 1400),
  // Locally hosted, Pexels-licensed photography replacing the former shoe images.
  galleryAthlete: '/images/gallery-athlete.jpg', // Pexels photo 32695888
  facilityEquipment: '/images/facility-equipment.jpg', // Pexels photo 29526372
  discipline: photo('photo-1538805060514-97d9cc17730c', 1600),
  progress: photo('photo-1571019614242-c5c5dee9f50b', 1600),
  athlete: photo('photo-1581009146145-b5ef050c2e1e', 1600),
  shadow: photo('photo-1541534741688-6078c6bfb5c5', 1600),
  gymDark: photo('photo-1526506118085-60ce8714f8c5', 1800),
  boxing: photo('photo-1517963628607-235ccdd5476c', 1400),
  studio: photo('photo-1611672585731-fa10603fb9e0', 1400),
  rack: photo('photo-1598971639058-fab3c3109a00', 1400),
  runner: photo('photo-1504257432389-52343af06ae3', 1400),
  floorLines: photo('photo-1518310383802-640c2de311b2', 1400),
  brightFloor: photo('photo-1596357395217-80de13130e92', 1800),
  coachAmina: photo('photo-1573497019940-1c28c88b4f3e', 1200, 84),
  coachBrian: photo('photo-1560250097-0b93528c311a', 1200, 84),
  coachFaith: photo('photo-1494790108377-be9c29b29330', 1200, 84),
  coachKevin: photo('photo-1500648767791-00dcc994a43e', 1200, 84),
  coachMercy: photo('photo-1534528741775-53994a69daeb', 1200, 84),
} as const;

export type HeroSlide = {
  id: string;
  image: string;
  alt: string;
  caption: string;
  focus: string;
  href: string;
  ctaLabel: string;
};

/** Four bright gym frames used by the homepage carousel. */
export const heroSlides: HeroSlide[] = [
  {
    id: 'strength-floor',
    image: imagery.heroBright,
    alt: 'Athlete lifting on a bright, modern gym floor',
    caption: 'EVERY REP HAS A REASON.',
    focus: 'STRENGTH TRAINING',
    href: '/services/strength-training',
    ctaLabel: 'EXPLORE STRENGTH',
  },
  {
    id: 'functional-movement',
    image: imagery.heroFunctional,
    alt: 'Athlete moving through a functional training session',
    caption: 'MOVE WITH PURPOSE.',
    focus: 'FUNCTIONAL FITNESS',
    href: '/services/functional-fitness',
    ctaLabel: 'EXPLORE FUNCTIONAL',
  },
  {
    id: 'conditioning-room',
    image: imagery.heroWide,
    alt: 'Training room with equipment ready for a session',
    caption: 'BUILD THE ENGINE.',
    focus: 'CARDIO AND CONDITIONING',
    href: '/services/cardio-and-conditioning',
    ctaLabel: 'EXPLORE CONDITIONING',
  },
  {
    id: 'coached-session',
    image: imagery.heroStrength,
    alt: 'Coach supporting an athlete through a strength session',
    caption: 'SHOW UP. GET STRONGER.',
    focus: 'PERSONAL TRAINING',
    href: '/services/personal-training',
    ctaLabel: 'EXPLORE COACHING',
  },
];

export type Service = {
  id: string;
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  detail: string;
  image: string;
  alt: string;
  href: string;
  bullets: string[];
  whatItInvolves: string;
  suitableFor: string;
  benefits: string[];
  typicalSession: string;
  relatedActivityIds: string[];
  ctaLabel: string;
};

export const services: Service[] = [
  {
    id: 'strength',
    slug: 'strength-training',
    title: 'STRENGTH TRAINING',
    kicker: 'BUILD POWER',
    summary: 'Progressive resistance work for people who want to get stronger and stay consistent.',
    detail:
      'Structured lifting sessions that build a base, develop technique and add load with intention. Every session has a purpose, whether you are starting from zero or returning to the bar.',
    image: imagery.strength,
    alt: 'Athlete performing a heavy strength training lift',
    href: '/services/strength-training',
    bullets: ['Progressive programming', 'Technique-first coaching', 'Free weights and machines'],
    whatItInvolves:
      'Compound lifts, accessory movements and progressive loading. Sessions focus on repeatable technique before intensity, with adjustments made as your capacity develops.',
    suitableFor:
      'Beginners who want a clear starting point, experienced lifters who want more structure, and anyone building strength for sport or everyday life.',
    benefits: [
      'Build strength that carries into daily movement',
      'Develop better control and lifting technique',
      'Create a measurable reason to keep showing up',
    ],
    typicalSession:
      'A short warm-up, one main lift with coached sets, two or three supporting movements, then a focused finisher and a cool-down.',
    relatedActivityIds: ['strength-development', 'core-training', 'beginner-fitness'],
    ctaLabel: 'ASK ABOUT STRENGTH',
  },
  {
    id: 'weight-training',
    slug: 'weight-training',
    title: 'WEIGHT TRAINING',
    kicker: 'SHAPE YOUR WORK',
    summary: 'Focused work with dumbbells, barbells and equipment to develop strength and control.',
    detail:
      'Learn to move well, train the whole body and build a routine you can repeat. Sessions can be adapted around your experience, goals and recovery.',
    image: imagery.weight,
    alt: 'Dumbbells and weight training equipment in a gym',
    href: '/services/weight-training',
    bullets: ['Full-body sessions', 'Equipment guidance', 'Adaptable intensity'],
    whatItInvolves:
      'Dumbbell, barbell and machine work arranged around the muscles you want to develop. Load, range and tempo are adjusted to the person doing the work.',
    suitableFor:
      'Anyone comfortable using gym equipment, including members who want a straightforward full-body routine they can progress over time.',
    benefits: [
      'Develop balanced strength across the body',
      'Learn equipment with practical guidance',
      'Train at an intensity that matches your stage',
    ],
    typicalSession:
      'A movement preparation block, a main strength pattern, two accessory exercises and a short, purposeful finish.',
    relatedActivityIds: ['strength-development', 'core-training', 'fitness-challenges'],
    ctaLabel: 'ASK ABOUT WEIGHTS',
  },
  {
    id: 'cardio-conditioning',
    slug: 'cardio-and-conditioning',
    title: 'CARDIO & CONDITIONING',
    kicker: 'RAISE YOUR ENGINE',
    summary: 'Conditioning that improves stamina, heart health and the ability to keep moving.',
    detail:
      'Intervals, steady-state work and circuit formats that challenge your cardiovascular system while keeping the training sustainable.',
    image: imagery.conditioning,
    alt: 'Athlete working through a conditioning circuit',
    href: '/services/cardio-and-conditioning',
    bullets: ['Interval training', 'Circuit formats', 'Measurable progress'],
    whatItInvolves:
      'Timed intervals, circuit stations and steady efforts that are scaled to your current fitness. Work and rest periods are set with clear intent.',
    suitableFor:
      'Members building stamina, people returning to exercise and anyone who wants conditioning that supports their strength work.',
    benefits: [
      'Improve cardiovascular capacity',
      'Increase work capacity for other training',
      'Build confidence through measurable rounds',
    ],
    typicalSession:
      'A progressive warm-up, a main conditioning block in intervals or circuits, then an easy cool-down and short review.',
    relatedActivityIds: ['hiit', 'circuits', 'group-conditioning'],
    ctaLabel: 'ASK ABOUT CONDITIONING',
  },
  {
    id: 'personal-training',
    slug: 'personal-training',
    title: 'PERSONAL TRAINING',
    kicker: 'TRAIN WITH DIRECTION',
    summary: 'One-to-one guidance built around your goal, your pace and your starting point.',
    detail:
      'Work directly with a coach on technique, programming and accountability. Ideal when you want a plan shaped around your schedule and specific target.',
    image: imagery.personal,
    alt: 'Coach guiding an athlete during a training session',
    href: '/services/personal-training',
    bullets: ['Individual programming', 'Form and technique support', 'Clear accountability'],
    whatItInvolves:
      'A coach-led session built around your goal, current ability and recovery. Expect direct feedback, clear demonstrations and a plan you can repeat.',
    suitableFor:
      'New members who want guidance, experienced trainees working on a specific goal, and anyone who trains better with dedicated accountability.',
    benefits: [
      'Get feedback on technique in real time',
      'Follow a session shaped around your goal',
      'Build a routine you can maintain between sessions',
    ],
    typicalSession:
      'A check-in, a focused warm-up, coached main work, technique corrections and a simple note of what to practise next.',
    relatedActivityIds: ['personal-coaching', 'beginner-fitness', 'mobility-and-flexibility'],
    ctaLabel: 'ASK ABOUT COACHING',
  },
  {
    id: 'functional-fitness',
    slug: 'functional-fitness',
    title: 'FUNCTIONAL FITNESS',
    kicker: 'MOVE WITH PURPOSE',
    summary: 'Athletic movement that builds balance, coordination and everyday strength.',
    detail:
      'Kettlebells, ropes, sleds and bodyweight work combine into sessions that make training feel athletic and useful outside the gym.',
    image: imagery.functional,
    alt: 'Functional fitness training with kettlebells',
    href: '/services/functional-fitness',
    bullets: ['Athletic movement', 'Coordination and balance', 'Full-body effort'],
    whatItInvolves:
      'Movement patterns such as pushing, pulling, hingeing, squatting and carrying, using kettlebells, bodyweight and simple functional tools.',
    suitableFor:
      'Members who enjoy varied sessions, athletes wanting better coordination and anyone who wants training that feels useful outside the gym.',
    benefits: [
      'Improve balance and coordination',
      'Build strength through full-body movement',
      'Keep sessions varied without losing structure',
    ],
    typicalSession:
      'A mobility warm-up, skill practice on one movement pattern, a circuit of functional stations and a short recovery close.',
    relatedActivityIds: ['mobility-and-flexibility', 'circuits', 'core-training'],
    ctaLabel: 'ASK ABOUT FUNCTIONAL',
  },
  {
    id: 'group-fitness',
    slug: 'group-fitness',
    title: 'GROUP FITNESS',
    kicker: 'THE ENERGY OF THE ROOM',
    summary: 'Shared sessions that turn hard work into something you look forward to.',
    detail:
      'Train alongside other people who are there for the same reason. The room sets the pace, the coach keeps it structured and the work stays honest.',
    image: imagery.group,
    alt: 'Group fitness class training together',
    href: '/services/group-fitness',
    bullets: ['Coach-led sessions', 'Supportive atmosphere', 'Varied formats'],
    whatItInvolves:
      'Coach-led circuits, strength sessions and conditioning blocks designed for a room of people working at compatible levels.',
    suitableFor:
      'People who enjoy training alongside others, members who need a clear schedule and anyone who draws energy from a shared session.',
    benefits: [
      'Train with clear coaching and pacing',
      'Build consistency through a fixed timetable',
      'Share the work with a focused room',
    ],
    typicalSession:
      'A group warm-up, a coach-led main block with options for different levels, then a short group cool-down.',
    relatedActivityIds: ['group-conditioning', 'hiit', 'fitness-challenges'],
    ctaLabel: 'ASK ABOUT GROUP SESSIONS',
  },
];

/** Backwards-compatible name used across the existing site. */
export const programmes = services;

export const pitbullValues = [
  {
    title: 'A PLACE TO FOCUS',
    body: 'A training floor built around showing up and doing the work, without the noise.',
  },
  {
    title: 'CONSISTENCY FIRST',
    body: 'Progress comes from repeated effort. The session you complete is the one that counts.',
  },
  {
    title: 'EQUIPMENT TO TRAIN PROPERLY',
    body: 'Free weights, machines and functional tools to support different ways of training.',
  },
  {
    title: 'PEOPLE WHO TRAIN',
    body: 'A community of members working towards their own version of stronger.',
  },
  {
    title: 'SUPPORT WHEN YOU NEED IT',
    body: 'Coaches and staff who can answer questions and help you find your next step.',
  },
] as const;

export const facilityHighlights = [
  {
    title: 'THE TRAINING FLOOR',
    copy: 'An open, purposeful space with room to move, lift and work without distraction.',
  },
  {
    title: 'STRENGTH EQUIPMENT',
    copy: 'Barbells, dumbbells, racks and machines for structured strength work.',
  },
  {
    title: 'FUNCTIONAL ZONE',
    copy: 'Space for kettlebells, circuits and athletic conditioning sessions.',
  },
] as const;

export type Activity = {
  id: string;
  name: string;
  focus: string;
  description: string;
};

/** Editable activity list surfaced on the homepage, services and coaches. */
export const activities: Activity[] = [
  { id: 'hiit', name: 'HIIT', focus: 'Conditioning', description: 'Short, sharp intervals with controlled recovery.' },
  { id: 'circuits', name: 'Circuits', focus: 'Full body', description: 'Station-based work that keeps the whole body moving.' },
  { id: 'core-training', name: 'Core', focus: 'Stability', description: 'Bracing, control and anti-rotation work for a stronger middle.' },
  { id: 'mobility-and-flexibility', name: 'Mobility and flexibility', focus: 'Movement', description: 'Range-of-motion work that supports better training positions.' },
  { id: 'stretching-and-recovery', name: 'Stretching and recovery', focus: 'Reset', description: 'Slower sessions that help you arrive ready for the next lift.' },
  { id: 'group-conditioning', name: 'Group conditioning', focus: 'Community', description: 'Coach-led conditioning with the pace of the room.' },
  { id: 'beginner-fitness', name: 'Beginner fitness', focus: 'Foundation', description: 'A clear first step with technique before intensity.' },
  { id: 'strength-development', name: 'Strength development', focus: 'Progressive', description: 'Structured loading that builds a repeatable base.' },
  { id: 'personal-coaching', name: 'Personal coaching', focus: 'Individual', description: 'One-to-one guidance shaped around your goal.' },
  { id: 'fitness-challenges', name: 'Fitness challenges', focus: 'Motivation', description: 'Time-bound goals that make progress visible.' },
];

export type MembershipPlan = {
  id: string;
  name: string;
  priceKes: number;
  tagline: string;
  description: string;
  benefits: string[];
  featured?: boolean;
  ctaLabel: string;
};

/** Demonstration prices in Kenyan shillings. Replace before final publication. */
export const membershipPlans: MembershipPlan[] = [
  {
    id: 'essentials',
    name: 'ESSENTIALS',
    priceKes: 3500,
    tagline: 'Your foundation',
    description: 'A straightforward membership for building a consistent routine.',
    benefits: [
      'Full access to the training floor',
      'Strength and conditioning equipment',
      'Locker and changing facilities',
      'Orientation on your first visit',
    ],
    ctaLabel: 'CHOOSE ESSENTIALS',
  },
  {
    id: 'performance',
    name: 'PERFORMANCE',
    priceKes: 5500,
    tagline: 'The committed option',
    description: 'More structure and support for members training with a specific goal.',
    benefits: [
      'Everything in Essentials',
      'Group training sessions',
      'Quarterly goal review',
      'Guest visit once a month',
    ],
    featured: true,
    ctaLabel: 'CHOOSE PERFORMANCE',
  },
  {
    id: 'unlimited',
    name: 'UNLIMITED',
    priceKes: 8000,
    tagline: 'Everything, all in',
    description: 'For members who want the full PITBULL experience, every week.',
    benefits: [
      'Everything in Performance',
      'Priority session booking',
      'Four personal coaching sessions',
      'Unlimited guest visits',
    ],
    ctaLabel: 'CHOOSE UNLIMITED',
  },
];

export type Coach = {
  id: string;
  name: string;
  role: string;
  specializations: string[];
  bio: string;
  experience: string;
  philosophy: string;
  image: string;
  alt: string;
};

/** Sample coach profiles for layout only. No verified credentials are implied. */
export const coaches: Coach[] = [
  {
    id: 'amina',
    name: 'Coach Amina',
    role: 'Sample strength coach',
    specializations: ['Strength training', 'Weight training', 'Beginner fitness'],
    bio: 'A sample profile showing how a coach introduces their approach, training style and area of focus.',
    experience: 'Sample experience field: six years',
    philosophy: 'Start with sound movement. Add load when the technique is ready to carry it.',
    image: imagery.coachAmina,
    alt: 'Sample portrait for the coach profile layout',
  },
  {
    id: 'brian',
    name: 'Coach Brian',
    role: 'Sample strength and conditioning coach',
    specializations: ['Strength development', 'Conditioning', 'Personal coaching'],
    bio: 'A sample profile for a coach who works across strength, conditioning and individual programming.',
    experience: 'Sample experience field: eight years',
    philosophy: 'A good plan is one you can repeat. A great session is one you finish better than you started.',
    image: imagery.coachBrian,
    alt: 'Sample portrait for the coach profile layout',
  },
  {
    id: 'faith',
    name: 'Coach Faith',
    role: 'Sample functional coach',
    specializations: ['Functional fitness', 'Core training', 'Mobility and flexibility'],
    bio: 'A sample profile showing a coach focused on athletic movement, control and full-body sessions.',
    experience: 'Sample experience field: five years',
    philosophy: 'Move well first. Then make that movement stronger, faster and more useful.',
    image: imagery.coachFaith,
    alt: 'Sample portrait for the coach profile layout',
  },
  {
    id: 'kevin',
    name: 'Coach Kevin',
    role: 'Sample functional and group coach',
    specializations: ['Functional fitness', 'HIIT', 'Group conditioning'],
    bio: 'A sample profile for a coach who leads varied group sessions and functional training blocks.',
    experience: 'Sample experience field: seven years',
    philosophy: 'Keep the room honest, keep the work clear and give everyone a reason to finish strong.',
    image: imagery.coachKevin,
    alt: 'Sample portrait for the coach profile layout',
  },
  {
    id: 'mercy',
    name: 'Coach Mercy',
    role: 'Sample conditioning coach',
    specializations: ['Cardio and conditioning', 'Group fitness', 'Fitness challenges'],
    bio: 'A sample profile showing a coach who builds stamina, confidence and energy in group sessions.',
    experience: 'Sample experience field: four years',
    philosophy: 'Conditioning is built one maintained round at a time. Consistency beats a heroic first attempt.',
    image: imagery.coachMercy,
    alt: 'Sample portrait for the coach profile layout',
  },
];

export const scheduleDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
export type ScheduleDay = (typeof scheduleDays)[number];
export type SchedulePeriod = 'morning' | 'afternoon' | 'evening';
export type ScheduleCategory =
  | 'Strength'
  | 'Weight Training'
  | 'Cardio & Conditioning'
  | 'Personal Training'
  | 'Functional Fitness'
  | 'Group Fitness';

export type ScheduleSession = {
  id: string;
  day: ScheduleDay;
  start: string;
  end: string;
  title: string;
  category: ScheduleCategory;
  trainer: string;
  period: SchedulePeriod;
  level: 'All levels' | 'Intermediate' | 'Advanced';
  description: string;
};

export const scheduleCategories: Array<ScheduleCategory | 'All'> = [
  'All',
  'Strength',
  'Weight Training',
  'Cardio & Conditioning',
  'Personal Training',
  'Functional Fitness',
  'Group Fitness',
];

export const periodLabels: Record<SchedulePeriod, string> = {
  morning: 'MORNING',
  afternoon: 'AFTERNOON',
  evening: 'EVENING',
};

/** Proposed weekly timetable. All times and trainer labels are demo content. */
export const scheduleSessions: ScheduleSession[] = [
  { id: 'mon-1', day: 'Mon', start: '06:00', end: '07:00', title: 'Early Strength', category: 'Strength', trainer: 'Coach Amina', period: 'morning', level: 'All levels', description: 'A focused full-body session to start the week with intent.' },
  { id: 'mon-2', day: 'Mon', start: '10:00', end: '11:00', title: 'Personal Training', category: 'Personal Training', trainer: 'Coach Brian', period: 'morning', level: 'All levels', description: 'One-to-one coaching shaped around your current goal.' },
  { id: 'mon-3', day: 'Mon', start: '13:00', end: '14:00', title: 'Lunchtime Lift', category: 'Weight Training', trainer: 'Coach Faith', period: 'afternoon', level: 'Intermediate', description: 'Efficient weight session built for a tight lunch break.' },
  { id: 'mon-4', day: 'Mon', start: '18:00', end: '19:15', title: 'Functional Hour', category: 'Functional Fitness', trainer: 'Coach Kevin', period: 'evening', level: 'All levels', description: 'Kettlebells, bodyweight and athletic movement.' },
  { id: 'mon-5', day: 'Mon', start: '19:30', end: '20:30', title: 'Conditioning Club', category: 'Group Fitness', trainer: 'Coach Mercy', period: 'evening', level: 'All levels', description: 'Coach-led circuit work with the energy of the room.' },

  { id: 'tue-1', day: 'Tue', start: '06:30', end: '07:30', title: 'Cardio Start', category: 'Cardio & Conditioning', trainer: 'Coach Mercy', period: 'morning', level: 'All levels', description: 'A steady build of stamina before the day begins.' },
  { id: 'tue-2', day: 'Tue', start: '09:00', end: '10:00', title: 'Technique Session', category: 'Weight Training', trainer: 'Coach Amina', period: 'morning', level: 'All levels', description: 'Dial in the fundamentals of safe, effective lifting.' },
  { id: 'tue-3', day: 'Tue', start: '12:30', end: '13:30', title: 'Express Strength', category: 'Strength', trainer: 'Coach Brian', period: 'afternoon', level: 'Intermediate', description: 'A compact strength session with no wasted time.' },
  { id: 'tue-4', day: 'Tue', start: '17:30', end: '18:45', title: 'Group Strength', category: 'Group Fitness', trainer: 'Coach Faith', period: 'evening', level: 'All levels', description: 'Shared barbell work with clear coaching and pacing.' },
  { id: 'tue-5', day: 'Tue', start: '19:00', end: '20:00', title: 'Personal Training', category: 'Personal Training', trainer: 'Coach Kevin', period: 'evening', level: 'All levels', description: 'Dedicated time with a coach, built around your plan.' },

  { id: 'wed-1', day: 'Wed', start: '06:00', end: '07:00', title: 'Functional Morning', category: 'Functional Fitness', trainer: 'Coach Kevin', period: 'morning', level: 'All levels', description: 'Mobility, balance and full-body athletic work.' },
  { id: 'wed-2', day: 'Wed', start: '10:30', end: '11:30', title: 'Personal Training', category: 'Personal Training', trainer: 'Coach Amina', period: 'morning', level: 'All levels', description: 'One-to-one session focused on your next milestone.' },
  { id: 'wed-3', day: 'Wed', start: '13:00', end: '14:00', title: 'Conditioning Break', category: 'Cardio & Conditioning', trainer: 'Coach Mercy', period: 'afternoon', level: 'All levels', description: 'Intervals that fit into a working day.' },
  { id: 'wed-4', day: 'Wed', start: '18:00', end: '19:00', title: 'Strength Lab', category: 'Strength', trainer: 'Coach Brian', period: 'evening', level: 'Intermediate', description: 'Progressive loading with time to focus on form.' },
  { id: 'wed-5', day: 'Wed', start: '19:15', end: '20:15', title: 'Group Conditioning', category: 'Group Fitness', trainer: 'Coach Faith', period: 'evening', level: 'All levels', description: 'A challenging, coach-led group session.' },

  { id: 'thu-1', day: 'Thu', start: '06:30', end: '07:30', title: 'Weight Room', category: 'Weight Training', trainer: 'Coach Faith', period: 'morning', level: 'All levels', description: 'Focused dumbbell and barbell work.' },
  { id: 'thu-2', day: 'Thu', start: '09:30', end: '10:30', title: 'Personal Training', category: 'Personal Training', trainer: 'Coach Kevin', period: 'morning', level: 'All levels', description: 'Individual coaching with clear next steps.' },
  { id: 'thu-3', day: 'Thu', start: '12:00', end: '13:00', title: 'Midday Cardio', category: 'Cardio & Conditioning', trainer: 'Coach Mercy', period: 'afternoon', level: 'All levels', description: 'Build capacity without losing the afternoon.' },
  { id: 'thu-4', day: 'Thu', start: '17:30', end: '18:45', title: 'Functional Circuit', category: 'Functional Fitness', trainer: 'Coach Amina', period: 'evening', level: 'Intermediate', description: 'Athletic stations that challenge the whole body.' },
  { id: 'thu-5', day: 'Thu', start: '19:00', end: '20:00', title: 'Strength Progression', category: 'Strength', trainer: 'Coach Brian', period: 'evening', level: 'Advanced', description: 'Heavier work for members comfortable with the basics.' },

  { id: 'fri-1', day: 'Fri', start: '06:00', end: '07:00', title: 'Full-Body Strength', category: 'Strength', trainer: 'Coach Brian', period: 'morning', level: 'All levels', description: 'Close the week with a complete strength session.' },
  { id: 'fri-2', day: 'Fri', start: '10:00', end: '11:00', title: 'Technique Lab', category: 'Weight Training', trainer: 'Coach Amina', period: 'morning', level: 'All levels', description: 'Refine movement patterns and lift with confidence.' },
  { id: 'fri-3', day: 'Fri', start: '13:00', end: '14:00', title: 'Express Conditioning', category: 'Cardio & Conditioning', trainer: 'Coach Mercy', period: 'afternoon', level: 'All levels', description: 'A short, sharp session with lasting effect.' },
  { id: 'fri-4', day: 'Fri', start: '18:00', end: '19:00', title: 'Group Strength', category: 'Group Fitness', trainer: 'Coach Faith', period: 'evening', level: 'All levels', description: 'Train hard alongside other members.' },
  { id: 'fri-5', day: 'Fri', start: '19:15', end: '20:15', title: 'Personal Training', category: 'Personal Training', trainer: 'Coach Kevin', period: 'evening', level: 'All levels', description: 'Finish the week with focused, individual guidance.' },

  { id: 'sat-1', day: 'Sat', start: '08:00', end: '09:15', title: 'Weekend Strength', category: 'Strength', trainer: 'Coach Brian', period: 'morning', level: 'All levels', description: 'The main lift of the weekend, coached from start to finish.' },
  { id: 'sat-2', day: 'Sat', start: '09:30', end: '10:30', title: 'Functional Movement', category: 'Functional Fitness', trainer: 'Coach Kevin', period: 'morning', level: 'All levels', description: 'Athletic movement, balance and control.' },
  { id: 'sat-3', day: 'Sat', start: '11:00', end: '12:00', title: 'Group Conditioning', category: 'Group Fitness', trainer: 'Coach Mercy', period: 'morning', level: 'All levels', description: 'High-energy circuits for the whole room.' },
  { id: 'sat-4', day: 'Sat', start: '14:00', end: '15:00', title: 'Personal Training', category: 'Personal Training', trainer: 'Coach Amina', period: 'afternoon', level: 'All levels', description: 'Book a dedicated session at your own pace.' },
  { id: 'sat-5', day: 'Sat', start: '16:00', end: '17:00', title: 'Weight Room Session', category: 'Weight Training', trainer: 'Coach Faith', period: 'afternoon', level: 'Intermediate', description: 'Open floor time with coaching support nearby.' },
  { id: 'sat-6', day: 'Sat', start: '18:00', end: '19:15', title: 'Weekend Conditioning', category: 'Cardio & Conditioning', trainer: 'Coach Mercy', period: 'evening', level: 'All levels', description: 'A coached circuit to close the weekend strong.' },

  { id: 'sun-1', day: 'Sun', start: '08:30', end: '09:30', title: 'Recovery Movement', category: 'Functional Fitness', trainer: 'Coach Amina', period: 'morning', level: 'All levels', description: 'Mobility and light movement to reset for the week.' },
  { id: 'sun-2', day: 'Sun', start: '10:00', end: '11:00', title: 'Sunday Lift', category: 'Strength', trainer: 'Coach Brian', period: 'morning', level: 'All levels', description: 'A short, focused strength session.' },
  { id: 'sun-3', day: 'Sun', start: '11:30', end: '12:30', title: 'Light Conditioning', category: 'Cardio & Conditioning', trainer: 'Coach Mercy', period: 'morning', level: 'All levels', description: 'Keep moving without overdoing it.' },
  { id: 'sun-4', day: 'Sun', start: '13:00', end: '14:00', title: 'Personal Training', category: 'Personal Training', trainer: 'Coach Kevin', period: 'afternoon', level: 'All levels', description: 'Plan the week ahead with a coach.' },
  { id: 'sun-5', day: 'Sun', start: '16:00', end: '17:00', title: 'Technique Tune-Up', category: 'Weight Training', trainer: 'Coach Faith', period: 'afternoon', level: 'All levels', description: 'Practise the basics with clear coach feedback.' },
  { id: 'sun-6', day: 'Sun', start: '18:00', end: '19:00', title: 'Reset Circuit', category: 'Group Fitness', trainer: 'Coach Faith', period: 'evening', level: 'All levels', description: 'A controlled group session to close the week.' },
];

/** Backwards-compatible alias for the existing schedule component. */
export const weeklySchedule = scheduleSessions;

export type GalleryImage = {
  src: string;
  alt: string;
  category: 'Training' | 'The space' | 'Atmosphere';
  ratio: 'portrait' | 'landscape' | 'square' | 'tall';
};

export const galleryImages: GalleryImage[] = [
  { src: imagery.heroBright, alt: 'Athlete training under bright gym lights', category: 'Atmosphere', ratio: 'landscape' },
  { src: imagery.heroPortrait, alt: 'Athlete lifting weights in a strength session', category: 'Training', ratio: 'tall' },
  { src: imagery.floorWide, alt: 'Open training floor with equipment', category: 'The space', ratio: 'landscape' },
  { src: imagery.conditioning, alt: 'Athlete working through a conditioning circuit', category: 'Training', ratio: 'square' },
  { src: imagery.introDetail, alt: 'Close detail of training equipment', category: 'The space', ratio: 'portrait' },
  { src: imagery.brightFloor, alt: 'Training equipment arranged on the gym floor', category: 'The space', ratio: 'portrait' },
  { src: imagery.rack, alt: 'Free weights arranged on a gym rack', category: 'The space', ratio: 'landscape' },
  { src: imagery.group, alt: 'Group training class working together', category: 'Training', ratio: 'landscape' },
  { src: imagery.gymDark, alt: 'Moody interior of a training space', category: 'Atmosphere', ratio: 'square' },
  { src: imagery.galleryAthlete, alt: 'Athlete lifting dumbbells during a gym strength session', category: 'Training', ratio: 'portrait' },
  { src: imagery.boxing, alt: 'Boxing training in progress', category: 'Training', ratio: 'tall' },
  { src: imagery.floorLines, alt: 'Training floor captured from a low angle', category: 'Atmosphere', ratio: 'landscape' },
];

export const gallery = galleryImages;

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  context: string;
  focus: string;
  image: string;
  featured?: boolean;
};

/** Clearly marked sample stories. Replace with approved member quotes. */
export const testimonials: Testimonial[] = [
  {
    id: 'sample-1',
    quote: 'I started with two sessions a week and just kept showing up. The work added up faster than I expected.',
    name: 'Sample member story',
    context: 'Strength training · editable demonstration content',
    focus: 'Strength',
    image: imagery.strength,
    featured: true,
  },
  {
    id: 'sample-2',
    quote: 'The room makes it easier to focus. Everyone is there to train, and that changes how you show up.',
    name: 'Sample member story',
    context: 'Group training · editable demonstration content',
    focus: 'Group training',
    image: imagery.group,
  },
  {
    id: 'sample-3',
    quote: 'Having someone explain the technique gave me the confidence to train on my own properly.',
    name: 'Sample member story',
    context: 'Personal training · editable demonstration content',
    focus: 'Personal coaching',
    image: imagery.personal,
  },
  {
    id: 'sample-4',
    quote: 'The conditioning sessions gave me a way to measure progress without guessing.',
    name: 'Sample member story',
    context: 'Conditioning · editable demonstration content',
    focus: 'Conditioning',
    image: imagery.conditioning,
  },
  {
    id: 'sample-5',
    quote: 'It is not fancy. It is a place to work, and that is exactly what I needed.',
    name: 'Sample member story',
    context: 'Membership · editable demonstration content',
    focus: 'Membership',
    image: imagery.floorWide,
  },
];

export const storyFocuses = ['All stories', 'Strength', 'Conditioning', 'Group training', 'Personal coaching', 'Membership'] as const;
export type StoryFocus = (typeof storyFocuses)[number];

export const formatKes = (amount: number) => `KSh ${amount.toLocaleString('en-KE')}`;

export const membershipFaqs = [
  {
    question: 'How much is a membership?',
    answer:
      `The indicative monthly plans on this page start at ${formatKes(membershipPlans[0].priceKes)}. Message the team or call to confirm the current rate and what is included before joining.`,
  },
  {
    question: 'Can I visit before joining?',
    answer:
      'Yes. Send an enquiry, call or WhatsApp the team and they will arrange a time for you to see the space and ask questions.',
  },
  {
    question: 'Do I need training experience?',
    answer:
      'No. Tell the team where you are starting from and they will point you towards the right session and level of support.',
  },
  {
    question: 'Can I change my plan later?',
    answer:
      'Ask the team about moving between plans. Most members start with a routine they can maintain and adjust as their training develops.',
  },
  {
    question: 'How do I ask about coaching?',
    answer:
      'Use the membership enquiry form, WhatsApp the team, or call either number listed on the contact page.',
  },
];

export const enquiryTopics = [
  { value: 'membership', label: 'Membership' },
  { value: 'visit', label: 'Visiting the gym' },
  { value: 'coaching', label: 'Personal coaching' },
  { value: 'guidance', label: 'Fitness guidance' },
  { value: 'schedule', label: 'Training times' },
  { value: 'business', label: 'Business enquiry' },
  { value: 'general', label: 'General question' },
] as const;
