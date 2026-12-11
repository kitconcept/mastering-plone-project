import { render, screen } from '@testing-library/react';
import FAQView from './FAQView';

test('renders one collapsible entry per question', () => {
  render(
    <FAQView
      data={{
        '@type': 'faq',
        faqs: [
          {
            '@id': 'a1',
            question: 'When are the talks?',
            answer: { 'content-type': 'text/html', data: '<p>In March.</p>' },
          },
          { '@id': 'b2', question: 'Is there a dinner?' },
        ],
      }}
      style={{ '--faq-accent': '#B04A00' }}
    />,
  );

  expect(screen.getAllByRole('group')).toHaveLength(2);
  expect(screen.getByText('When are the talks?').tagName).toBe('SUMMARY');
  expect(screen.getByText('In March.')).toBeTruthy();
});
