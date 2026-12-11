import type { ConfigType } from '@plone/registry';
import TalkView from '../components/Views/TalkView';
import type { BlockExtension } from '@plone/types';
import Sponsors from '../components/Sponsors/Sponsors';
import TalkListingVariation from '../components/variations/TalkListingVariation';

export default function install(config: ConfigType) {
  // Exercise 1: block chooser settings
  const blocks = config.blocks.blocksConfig;

  // Hide the Video block from editors
  blocks.video.restricted = true;

  // Show the Listing block under "Most used"
  blocks.listing.mostUsed = true;

  // Bonus: the form block (id "schemaForm", from @plone/volto-form-block)
  // can only be added to pages of type Document
  blocks.schemaForm.restricted = ({ contentType }) =>
    contentType !== 'Document';

  // Exercise 3: a view for the talk content type
  config.views.contentTypesViews = {
    ...config.views.contentTypesViews,
    talk: TalkView,
  };

  // Exercise 4: sponsors below the content of every page
  config.registerSlotComponent({
    slot: 'belowContent',
    name: 'sponsors',
    component: Sponsors,
  });

  // Exercise 6: a "Talks" variation for the listing (and search) block
  const listing = blocks.listing;
  listing.variations = [
    ...(listing.variations as BlockExtension[]),
    {
      id: 'talks',
      title: 'Talks',
      template: TalkListingVariation,
    },
  ];

  return config;
}
