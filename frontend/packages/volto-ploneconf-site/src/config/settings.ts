import type { ConfigType } from '@plone/registry';
import TalkView from '../components/Views/TalkView';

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

  // Exercise 4: register the Sponsors slot component
  // Exercise 6: add the "talks" listing variation
  return config;
}
