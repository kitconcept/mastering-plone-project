import type { ConfigType } from '@plone/registry';
import listIcon from '@plone/volto/icons/list-bullet.svg';
import FAQView from '../components/Blocks/FAQ/FAQView';
import { faqSchema } from '../components/Blocks/FAQ/schema';
// Bonus: import FAQEdit from '../components/Blocks/FAQ/FAQEdit';

export default function install(config: ConfigType) {
  config.blocks.blocksConfig.faq = {
    id: 'faq',
    title: 'FAQ',
    icon: listIcon,
    group: 'text',
    view: FAQView,
    // edit: FAQEdit,  // leave out to use Volto's DefaultEdit
    blockSchema: faqSchema,
    restricted: false,
    mostUsed: false,
    sidebarTab: 1,
  };

  return config;
}
