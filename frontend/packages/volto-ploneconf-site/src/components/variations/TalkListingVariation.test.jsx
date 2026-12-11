import { render, screen } from '@testing-library/react';
import { Provider } from 'react-intl-redux';
import configureStore from 'redux-mock-store';
import TalkListingVariation from './TalkListingVariation';

const mockStore = configureStore();

const store = mockStore({
  intl: { locale: 'en', messages: {} },
});

test('shows speaker, room and audience from the catalog metadata', () => {
  render(
    <Provider store={store}>
      <TalkListingVariation
        isEditMode
        items={[
          {
            '@id': 'http://localhost:3000/talks/security',
            title: 'Security of Plone',
            speaker: 'Ada Lovelace',
            room: '101',
            audience: ['beginner', 'advanced'],
          },
        ]}
      />
    </Provider>,
  );

  expect(screen.getByText('Security of Plone')).toBeTruthy();
  expect(screen.getByText('Ada Lovelace')).toBeTruthy();
  expect(screen.getByText('Room: 101')).toBeTruthy();
  expect(screen.getByText('advanced').className).toBe('audience-advanced');
});
