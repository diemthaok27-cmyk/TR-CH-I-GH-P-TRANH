import { Question, LeaderboardEntry } from '../types';

export const mockQuestions: Question[] = [
  {
    id: '1',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1200px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg',
    question: 'Tên của tác phẩm này là gì?',
    options: ['Đêm đầy sao (The Starry Night)', 'Hoa hướng dương', 'Quán cà phê đêm', 'Phòng ngủ ở Arles'],
    correctAnswer: 0,
  },
  {
    id: '2',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg/1200px-Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg',
    question: 'Đây là bức chân dung tự họa của ai?',
    options: ['Claude Monet', 'Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci'],
    correctAnswer: 1,
  },
  {
    id: '3',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Vincent_Willem_van_Gogh_-_Quatorze_tournesols_-_Google_Art_Project.jpg/1200px-Vincent_Willem_van_Gogh_-_Quatorze_tournesols_-_Google_Art_Project.jpg',
    question: 'Loài hoa nào thường xuyên xuất hiện trong tranh của Van Gogh?',
    options: ['Hoa hồng', 'Hoa sen', 'Hoa hướng dương', 'Hoa tulip'],
    correctAnswer: 2,
  },
  {
    id: '4',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Vincent_van_Gogh_-_The_Church_in_Auvers-sur-Oise%2C_View_from_the_Chevet_-_Google_Art_Project.jpg/1200px-Vincent_van_Gogh_-_The_Church_in_Auvers-sur-Oise%2C_View_from_the_Chevet_-_Google_Art_Project.jpg',
    question: 'Bức tranh này vẽ địa điểm nào?',
    options: ['Nhà thờ ở Auvers', 'Cánh đồng lúa mì', 'Vườn hoa', 'Cầu Langlois'],
    correctAnswer: 0,
  }
];

export const getLeaderboard = (): LeaderboardEntry[] => {
  const data = localStorage.getItem('van_gogh_leaderboard');
  if (data) return JSON.parse(data);
  return [
    { id: '1', name: 'Nguyễn Văn A', className: '6A1', score: 1000, date: '2024-03-20' },
    { id: '2', name: 'Trần Thị B', className: '6A2', score: 850, date: '2024-03-21' },
    { id: '3', name: 'Lê Văn C', className: '6A1', score: 700, date: '2024-03-22' },
  ];
};

export const saveScore = (entry: Omit<LeaderboardEntry, 'id' | 'date'>) => {
  const leaderboard = getLeaderboard();
  const newEntry: LeaderboardEntry = {
    ...entry,
    id: Math.random().toString(36).substr(2, 9),
    date: new Date().toISOString().split('T')[0],
  };
  leaderboard.push(newEntry);
  leaderboard.sort((a, b) => b.score - a.score);
  localStorage.setItem('van_gogh_leaderboard', JSON.stringify(leaderboard.slice(0, 10)));
};
