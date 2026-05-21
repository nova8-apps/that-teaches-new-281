export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type SkillCategory = 'Dribbling' | 'Ball Control' | 'Shooting' | 'Passing' | 'Defending';

export interface SoccerMove {
  id: string;
  name: string;
  description: string;
  category: SkillCategory;
  difficulty: SkillLevel;
  estimatedTime: string;
  equipment?: string;
  videoThumbnail: string;
  videoUrl: string;
  steps: {
    number: number;
    title: string;
    description: string;
    image: string;
  }[];
  commonMistakes: string[];
  dateUnlocked: string;
  isPremium?: boolean;
}

export interface PracticeLog {
  id: string;
  moveId: string;
  date: string;
  videoUrl?: string;
  completed: boolean;
}

const today = new Date();
const yesterday = new Date(today);
yesterday.setDate(today.getDate() - 1);
const twoDaysAgo = new Date(today);
twoDaysAgo.setDate(today.getDate() - 2);
const threeDaysAgo = new Date(today);
threeDaysAgo.setDate(today.getDate() - 3);
const fourDaysAgo = new Date(today);
fourDaysAgo.setDate(today.getDate() - 4);
const fiveDaysAgo = new Date(today);
fiveDaysAgo.setDate(today.getDate() - 5);
const sixDaysAgo = new Date(today);
sixDaysAgo.setDate(today.getDate() - 6);

export const DEMO_MOVES: SoccerMove[] = [
  {
    id: '1',
    name: 'Elastico (Flip Flap)',
    description: 'A quick directional change that fakes out defenders. Push the ball with the outside of your foot, then snap it back with the inside.',
    category: 'Dribbling',
    difficulty: 'Intermediate',
    estimatedTime: '8 mins',
    videoThumbnail: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
    videoUrl: 'https://example.com/elastico.mp4',
    dateUnlocked: today.toISOString(),
    steps: [
      {
        number: 1,
        title: 'Approach at moderate speed',
        description: 'Dribble toward the defender at about 70% speed with the ball slightly ahead.',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400',
      },
      {
        number: 2,
        title: 'Push with outside of foot',
        description: 'Use the outside of your strong foot to push the ball to the right (or left if using left foot).',
        image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400',
      },
      {
        number: 3,
        title: 'Snap back with inside',
        description: 'Immediately snap your foot inward and use the inside to pull the ball back in the opposite direction.',
        image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400',
      },
      {
        number: 4,
        title: 'Accelerate away',
        description: 'Explode into space with the ball after the change of direction.',
        image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400',
      },
    ],
    commonMistakes: [
      'Pushing the ball too far on the first touch',
      'Not snapping the inside touch fast enough',
      'Failing to accelerate after the move',
      'Telegraphing the move with your body',
    ],
  },
  {
    id: '2',
    name: 'Cruyff Turn',
    description: 'Fake a pass or shot, then drag the ball behind your standing leg to change direction 90°.',
    category: 'Ball Control',
    difficulty: 'Beginner',
    estimatedTime: '6 mins',
    videoThumbnail: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=800',
    videoUrl: 'https://example.com/cruyff.mp4',
    dateUnlocked: yesterday.toISOString(),
    steps: [
      {
        number: 1,
        title: 'Shape to pass or shoot',
        description: "Plant your non-kicking foot next to the ball and wind up as if you're about to pass.",
        image: 'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=400',
      },
      {
        number: 2,
        title: 'Drag behind standing leg',
        description: 'Instead of striking, use the inside of your kicking foot to drag the ball behind your planted leg.',
        image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400',
      },
      {
        number: 3,
        title: 'Turn and accelerate',
        description: 'Pivot on your standing foot and burst away in the new direction.',
        image: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=400',
      },
    ],
    commonMistakes: [
      'Not selling the fake pass or shot',
      'Dragging the ball too far behind',
      'Losing balance during the turn',
    ],
  },
  {
    id: '3',
    name: 'Stepover Double Touch',
    description: 'Perform a stepover to freeze the defender, then exit with a quick double touch.',
    category: 'Dribbling',
    difficulty: 'Intermediate',
    estimatedTime: '7 mins',
    videoThumbnail: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800',
    videoUrl: 'https://example.com/stepover.mp4',
    dateUnlocked: twoDaysAgo.toISOString(),
    steps: [
      {
        number: 1,
        title: 'Circle foot around ball',
        description: 'Move your foot in a circular motion around the outside of the ball without touching it.',
        image: 'https://images.unsplash.com/photo-1556817411-58c45dd94e8c?w=400',
      },
      {
        number: 2,
        title: 'Plant and push opposite',
        description: 'Plant your stepover foot and push the ball in the opposite direction with your other foot.',
        image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=400',
      },
      {
        number: 3,
        title: 'Second touch for control',
        description: 'Immediately take a second touch to maintain close control and accelerate.',
        image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400',
      },
    ],
    commonMistakes: [
      'Stepover motion is too slow',
      'Second touch is too heavy',
      'Body weight not shifting with the move',
    ],
  },
  {
    id: '4',
    name: 'Inside Cut',
    description: 'A simple but effective cut with the inside of your foot to change direction sharply.',
    category: 'Ball Control',
    difficulty: 'Beginner',
    estimatedTime: '5 mins',
    videoThumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
    videoUrl: 'https://example.com/inside-cut.mp4',
    dateUnlocked: threeDaysAgo.toISOString(),
    steps: [
      {
        number: 1,
        title: 'Dribble at pace',
        description: 'Approach with the ball at your feet, maintaining moderate speed.',
        image: 'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=400',
      },
      {
        number: 2,
        title: 'Plant and cut',
        description: 'Plant your non-kicking foot and use the inside of your other foot to cut the ball 90°.',
        image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400',
      },
      {
        number: 3,
        title: 'Accelerate away',
        description: 'Push off and sprint into the new direction.',
        image: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=400',
      },
    ],
    commonMistakes: [
      'Cutting the ball too far ahead',
      'Not planting the standing foot firmly',
    ],
  },
  {
    id: '5',
    name: 'Rainbow Flick',
    description: 'Roll the ball up your back heel and flick it over your head (and the defender).',
    category: 'Ball Control',
    difficulty: 'Advanced',
    estimatedTime: '10 mins',
    videoThumbnail: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800',
    videoUrl: 'https://example.com/rainbow.mp4',
    dateUnlocked: fourDaysAgo.toISOString(),
    isPremium: true,
    steps: [
      {
        number: 1,
        title: 'Position ball between feet',
        description: 'Place the ball between your heels, one foot slightly ahead.',
        image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400',
      },
      {
        number: 2,
        title: 'Roll up back heel',
        description: 'Use your back foot to roll the ball up the back of your front leg.',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400',
      },
      {
        number: 3,
        title: 'Flick over head',
        description: 'As the ball reaches your calf, flick your heel upward to launch it over your head.',
        image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400',
      },
      {
        number: 4,
        title: 'Recover and continue',
        description: 'Turn quickly and regain possession of the ball.',
        image: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=400',
      },
    ],
    commonMistakes: [
      'Not rolling the ball high enough up your leg',
      'Flicking too late or too early',
      'Losing balance during the flick',
    ],
  },
  {
    id: '6',
    name: 'La Croqueta',
    description: 'Push the ball from one foot to the other laterally, sliding it through a tight space.',
    category: 'Dribbling',
    difficulty: 'Intermediate',
    estimatedTime: '7 mins',
    videoThumbnail: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800',
    videoUrl: 'https://example.com/croqueta.mp4',
    dateUnlocked: fiveDaysAgo.toISOString(),
    steps: [
      {
        number: 1,
        title: 'Position yourself',
        description: 'Stand with feet slightly wider than shoulder-width, ball in the middle.',
        image: 'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=400',
      },
      {
        number: 2,
        title: 'Push with inside of foot',
        description: 'Use the inside of one foot to push the ball horizontally toward your other foot.',
        image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400',
      },
      {
        number: 3,
        title: 'Receive with other foot',
        description: 'Stop the ball with the inside of your opposite foot and continue dribbling.',
        image: 'https://images.unsplash.com/photo-1556817411-58c45dd94e8c?w=400',
      },
    ],
    commonMistakes: [
      'Pushing the ball too far or too softly',
      'Not shifting body weight laterally',
      'Telegraphing the move with upper body',
    ],
  },
  {
    id: '7',
    name: 'Drag Back Turn',
    description: 'Pull the ball back with your sole and spin 180° to escape pressure.',
    category: 'Ball Control',
    difficulty: 'Beginner',
    estimatedTime: '5 mins',
    videoThumbnail: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800',
    videoUrl: 'https://example.com/dragback.mp4',
    dateUnlocked: sixDaysAgo.toISOString(),
    steps: [
      {
        number: 1,
        title: 'Place sole on ball',
        description: 'Stop the ball with the sole of your foot.',
        image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400',
      },
      {
        number: 2,
        title: 'Drag backward',
        description: 'Pull the ball backward while pivoting on your standing foot.',
        image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400',
      },
      {
        number: 3,
        title: 'Turn and exit',
        description: 'Complete the 180° turn and push the ball away in the new direction.',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400',
      },
    ],
    commonMistakes: [
      'Dragging too slowly',
      'Losing balance during the spin',
      'Not protecting the ball with your body',
    ],
  },
];

export const DEMO_PRACTICE_LOGS: PracticeLog[] = [
  { id: '1', moveId: '2', date: yesterday.toISOString(), completed: true },
  { id: '2', moveId: '3', date: twoDaysAgo.toISOString(), completed: true },
  { id: '3', moveId: '4', date: threeDaysAgo.toISOString(), completed: true },
  { id: '4', moveId: '5', date: fourDaysAgo.toISOString(), completed: true },
  { id: '5', moveId: '6', date: fiveDaysAgo.toISOString(), completed: true },
  { id: '6', moveId: '7', date: sixDaysAgo.toISOString(), completed: true },
];
