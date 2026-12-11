import { faqSchema } from './schema';

const intl = { formatMessage: (message) => message.defaultMessage };

test('FAQ schema has a question list and an accent style field', () => {
  const schema = faqSchema({ intl });

  expect(schema.properties.faqs.widget).toBe('object_list');
  expect(schema.properties.faqs.schema.properties.answer.widget).toBe(
    'richtext',
  );

  const styles = schema.properties.styles.schema;
  expect(styles.fieldsets[0].fields).toContain('--faq-accent');
  expect(styles.properties['--faq-accent'].widget).toBe('select');
});
