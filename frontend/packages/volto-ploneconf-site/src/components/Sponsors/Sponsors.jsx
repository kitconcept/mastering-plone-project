import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ConditionalLink from '@plone/volto/components/manage/ConditionalLink/ConditionalLink';
import Image from '@plone/volto/components/theme/Image/Image';
import { searchContent } from '@plone/volto/actions/search/search';
import './Sponsors.css';

const LEVELS = ['gold', 'silver', 'bronze'];

const groupByLevel = (items = []) =>
  items.reduce((groups, item) => {
    const level = item.level || 'bronze';
    groups[level] = [...(groups[level] || []), item];
    return groups;
  }, {});

const Sponsors = () => {
  const dispatch = useDispatch();
  const items = useSelector(
    (state) => state.search.subrequests.sponsors?.items,
  );

  useEffect(() => {
    dispatch(
      searchContent(
        '/',
        {
          portal_type: ['sponsor'],
          review_state: 'published',
          sort_on: 'effective',
          metadata_fields: ['level', 'url'],
        },
        'sponsors',
      ),
    );
  }, [dispatch]);

  if (!items?.length) {
    return null;
  }

  const groups = groupByLevel(items);

  return (
    <section className="sponsors" aria-labelledby="sponsors-heading">
      <h2 id="sponsors-heading">Sponsors</h2>
      {LEVELS.filter((level) => groups[level]).map((level) => (
        <div key={level} className={`sponsor-level sponsor-level-${level}`}>
          <h3>{level}</h3>
          <ul>
            {groups[level].map((item) => (
              <li key={item['@id']}>
                {/* Bonus: link to the sponsor's website */}
                <ConditionalLink
                  to={item.url}
                  openLinkInNewTab
                  condition={!!item.url}
                >
                  <Image
                    item={item}
                    imageField="logo"
                    alt={item.title}
                    className="sponsor-logo"
                  />
                </ConditionalLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
};

export default Sponsors;
