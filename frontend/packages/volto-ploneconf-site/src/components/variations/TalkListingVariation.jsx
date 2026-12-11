import ConditionalLink from '@plone/volto/components/manage/ConditionalLink/ConditionalLink';
import Component from '@plone/volto/components/theme/Component/Component';
import { When } from '@plone/volto/components/theme/View/EventDatesInfo';
import { flattenToAppURL, isInternalURL } from '@plone/volto/helpers/Url/Url';
import './TalkListingVariation.css';

// Started as a copy of core's Listing/SummaryTemplate.jsx.
// Catalog results only carry metadata columns: speaker, room and audience
// are added as metadata by the training backend (audience and room as tokens).
const TalkListingVariation = ({ items, linkTitle, linkHref, isEditMode }) => {
  const href = linkHref?.[0]?.['@id'] || '';
  let link = null;

  if (isInternalURL(href)) {
    link = (
      <ConditionalLink to={flattenToAppURL(href)} condition={!isEditMode}>
        {linkTitle || href}
      </ConditionalLink>
    );
  } else if (href) {
    link = <a href={href}>{linkTitle || href}</a>;
  }

  return (
    <>
      <ul className="talk-listing">
        {items.map((item) => (
          <li key={item['@id']} className="talk-listing-item">
            <ConditionalLink item={item} condition={!isEditMode}>
              <Component componentName="PreviewImage" item={item} alt="" />
              <div className="talk-listing-body">
                {item.start && (
                  <When
                    start={item.start}
                    end={item.end}
                    whole_day={item.whole_day}
                    open_end={item.open_end}
                  />
                )}
                <h3>{item.title || item.id}</h3>
                {item.speaker && <p className="speaker">{item.speaker}</p>}
                {item.room && <p className="room">Room: {item.room}</p>}
                {item.audience?.length > 0 && (
                  <ul className="audience">
                    {item.audience.map((audience) => (
                      <li key={audience} className={`audience-${audience}`}>
                        {audience}
                      </li>
                    ))}
                  </ul>
                )}
                {item.description && <p>{item.description}</p>}
              </div>
            </ConditionalLink>
          </li>
        ))}
      </ul>
      {link && <div className="footer">{link}</div>}
    </>
  );
};

export default TalkListingVariation;
