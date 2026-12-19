import { describe, expect, it } from 'vitest';

import { getFeedbacks } from '@/app/Actions/feedbacksActions';

describe('getFeedbacks', () => {
  it('returns the simulated feedback list', async () => {
    const feedbacks = await getFeedbacks();

    expect(feedbacks).toHaveLength(2);
    expect(feedbacks[0]).toMatchObject({
      id: 1,
      name: 'João Silva',
      company: 'Tech Solutions',
      project: 'E-commerce Platform',
      rating: 5,
    });
    expect(feedbacks[1]).toMatchObject({
      id: 2,
      name: 'Maria Santos',
      company: 'Digital Agency',
      project: 'Website Redesign',
      rating: 5,
    });
    for (const feedback of feedbacks) {
      expect(feedback.image).toMatch(/^\/placeholder\.svg/);
      expect(feedback.comment.length).toBeGreaterThan(0);
    }
  });
});
