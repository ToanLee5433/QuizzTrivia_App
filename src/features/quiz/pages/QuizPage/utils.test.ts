import { checkShortAnswer } from './utils';

const question = {
  type: 'short_answer' as const,
  correctAnswer: 'Hà Nội',
  acceptedAnswers: ['Thủ đô Hà Nội', ''],
};

test.each([
  ['canonical spelling', 'Hà Nội', true],
  ['uppercase', 'HÀ NỘI', true],
  ['decomposed Vietnamese', 'Hà Nội'.normalize('NFD'), true],
  ['alternate spelling and spaces', '  THỦ\tĐÔ  HÀ NỘI '.normalize('NFD'), true],
  ['different accents', 'Ha Nội', false],
  ['different answer', 'Huế', false],
  ['empty input', '', false],
  ['whitespace-only input', ' \n\t', false],
])('%s', (_case, answer, expected) => {
  expect(checkShortAnswer(answer, question)).toBe(expected);
});

test('uses an accepted answer when the primary answer is absent', () => {
  expect(checkShortAnswer('Cần Thơ'.normalize('NFD'), {
    type: 'short_answer',
    acceptedAnswers: ['Cần Thơ'],
  })).toBe(true);
});
