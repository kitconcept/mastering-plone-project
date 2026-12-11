// Bonus of exercise 5: only needed if you want more than Volto's DefaultEdit,
// which already renders the view plus a sidebar form built from blockSchema.
import { useIntl } from 'react-intl';
import SidebarPortal from '@plone/volto/components/manage/Sidebar/SidebarPortal';
import BlockDataForm from '@plone/volto/components/manage/Form/BlockDataForm';
import FAQView from './FAQView';
import { faqSchema } from './schema';

const FAQEdit = (props) => {
  const { data, block, selected, onChangeBlock } = props;
  const intl = useIntl();
  const schema = faqSchema({ ...props, intl });

  return (
    <>
      <FAQView {...props} />
      <SidebarPortal selected={selected}>
        <BlockDataForm
          schema={schema}
          title={schema.title}
          formData={data}
          block={block}
          onChangeBlock={onChangeBlock}
          onChangeField={(id, value) =>
            onChangeBlock(block, { ...data, [id]: value })
          }
        />
      </SidebarPortal>
    </>
  );
};

export default FAQEdit;
