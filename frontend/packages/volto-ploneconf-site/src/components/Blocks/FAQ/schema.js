import { defineMessages } from 'react-intl';
import { addStyling } from '@plone/volto/helpers/Extensions/withBlockSchemaEnhancer';

const messages = defineMessages({
  faq: { id: 'FAQ', defaultMessage: 'FAQ' },
  questions: { id: 'Questions', defaultMessage: 'Questions' },
  question: { id: 'Question', defaultMessage: 'Question' },
  answer: { id: 'Answer', defaultMessage: 'Answer' },
  accent: { id: 'Accent', defaultMessage: 'Accent' },
});

const qaSchema = (intl) => ({
  title: intl.formatMessage(messages.question),
  fieldsets: [
    { id: 'default', title: 'Default', fields: ['question', 'answer'] },
  ],
  properties: {
    question: {
      title: intl.formatMessage(messages.question),
      widget: 'textarea',
    },
    answer: {
      title: intl.formatMessage(messages.answer),
      widget: 'richtext',
    },
  },
  required: ['question'],
});

// Exercise 5: everything except addStyling.
// Exercise 5b (block styles): the addStyling part.
export const faqSchema = ({ intl }) => {
  const schema = {
    title: intl.formatMessage(messages.faq),
    fieldsets: [{ id: 'default', title: 'Default', fields: ['faqs'] }],
    properties: {
      faqs: {
        title: intl.formatMessage(messages.questions),
        widget: 'object_list',
        schema: qaSchema(intl),
      },
    },
    required: [],
  };

  addStyling({ schema, intl });
  const styles = schema.properties.styles.schema;
  styles.properties['--faq-accent'] = {
    title: intl.formatMessage(messages.accent),
    widget: 'select',
    choices: [
      ['#006A9C', 'Blue'],
      ['#B04A00', 'Orange'],
    ],
  };
  styles.fieldsets[0].fields.push('--faq-accent');

  return schema;
};
