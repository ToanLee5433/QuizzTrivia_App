import { httpsCallable } from 'firebase/functions';
import { FirebaseAIService } from './firebaseAIService';

jest.mock('firebase/functions', () => ({ getFunctions: () => ({}), httpsCallable: jest.fn() }));
jest.mock('firebase/auth', () => ({ getAuth: () => ({ currentUser: { uid: 'fixture' } }) }));

test('normalizes a valid generated sequence and skips a broken one without dropping other questions', async () => {
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  const generated = {
    type: 'ordering', question: 'Arrange the values',
    orderingItems: ['5', '2', '9', '1'], correctOrder: [3, 1, 0, 2],
  };
  const call = jest.fn().mockResolvedValue({ data: { success: true, questions: [
    generated,
    { ...generated, question: 'Broken ordering', correctOrder: [1, 1, 0, 2] },
    { type: 'short_answer', question: 'Thủ đô Việt Nam?', correctAnswer: 'Hà Nội' },
  ] } });
  (httpsCallable as jest.Mock).mockReturnValue(call);
  try {
    const questions = await FirebaseAIService.generateQuestions({}, { content: 'Synthetic quiz fixture' });
    expect(questions.map(question => question.type)).toEqual(['ordering', 'short_answer']);
    const items = questions[0].orderingItems!;
    expect(items.map(item => item.text)).toEqual(['5', '2', '9', '1']);
    expect([...items].sort((a, b) => a.correctOrder - b.correctOrder).map(item => item.text)).toEqual(['1', '2', '5', '9']);
    expect(call).toHaveBeenCalledTimes(1);
  } finally {
    log.mockRestore();
    warn.mockRestore();
  }
});
