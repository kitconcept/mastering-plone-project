import './faq.css';

// Renders in view mode and, through Volto's DefaultEdit, in edit mode too.
const FAQView = (props) => {
  const { data, className, style } = props;
  const faqs = data.faqs || [];

  return (
    <div
      className={['block', 'faq', className].filter(Boolean).join(' ')}
      style={style}
    >
      {faqs.length === 0 && <p className="faq-empty">No questions yet.</p>}
      {faqs.map((item) => (
        <details key={item['@id']} className="faq-item">
          <summary>{item.question}</summary>
          {item.answer?.data && (
            <div
              className="faq-answer"
              dangerouslySetInnerHTML={{ __html: item.answer.data }}
            />
          )}
        </details>
      ))}
    </div>
  );
};

export default FAQView;
