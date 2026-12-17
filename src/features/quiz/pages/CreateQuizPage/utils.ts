export { checkShortAnswer } from '../QuizPage/utils';

export function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

// Utility để tạo accepted answers tự động
export const generateAcceptedAnswers = (correctAnswer: string): string[] => {
  if (!correctAnswer.trim()) return [];
  
  const answer = correctAnswer.trim();
  const accepted = [
    answer, // Nguyên văn
    answer.toLowerCase(), // Chữ thường
    answer.toUpperCase(), // Chữ hoa
    answer.charAt(0).toUpperCase() + answer.slice(1).toLowerCase(), // Capitalize
    // Loại bỏ dấu (nếu có)
    answer.normalize('NFD').replace(/[\u0300-\u036f]/g, ''),
    answer.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''),
  ];
  
  // Loại bỏ trùng lặp và rỗng
  return [...new Set(accepted)].filter(v => v.trim() !== '');
};
