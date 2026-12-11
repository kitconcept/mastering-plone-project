import Image from '@plone/volto/components/theme/Image/Image';
import { When } from '@plone/volto/components/theme/View/EventDatesInfo';
import './TalkView.css';

const TalkView = ({ content }) => {
  return (
    <div id="page-document" className="view-wrapper talk-view">
      <h1 className="documentFirstHeading">
        {content.type_of_talk && (
          <span className="type-of-talk">{content.type_of_talk.title}: </span>
        )}
        {content.title}
      </h1>
      {content.description && (
        <p className="documentDescription">{content.description}</p>
      )}

      <aside className="talk-facts">
        {content.start && !content.hide_date && (
          <>
            <h2>When</h2>
            <When
              start={content.start}
              end={content.end}
              whole_day={content.whole_day}
              open_end={content.open_end}
            />
          </>
        )}
        {content.room && (
          <>
            <h2>Where</h2>
            <p>{content.room.title}</p>
          </>
        )}
        {content.audience?.length > 0 && (
          <>
            <h2>Audience</h2>
            <ul className="audience">
              {content.audience.map((item) => (
                <li key={item.token} className={`audience-${item.token}`}>
                  {item.title}
                </li>
              ))}
            </ul>
          </>
        )}
      </aside>

      {content.details?.data && (
        <div
          className="talk-details"
          dangerouslySetInnerHTML={{ __html: content.details.data }}
        />
      )}

      <section className="speaker">
        {content.image && (
          <Image
            item={content}
            imageField="image"
            alt={content.speaker || ''}
            className="speaker-image"
          />
        )}
        {content.speaker && <h2>{content.speaker}</h2>}
        {content.website ? (
          <p>
            <a href={content.website}>{content.company || content.website}</a>
          </p>
        ) : (
          content.company && <p>{content.company}</p>
        )}
        {content.email && (
          <p>
            Email: <a href={`mailto:${content.email}`}>{content.email}</a>
          </p>
        )}
        {content.github && (
          <p>
            GitHub:{' '}
            <a href={`https://github.com/${content.github}`}>
              {content.github}
            </a>
          </p>
        )}
        {content.speaker_biography?.data && (
          <div
            dangerouslySetInnerHTML={{
              __html: content.speaker_biography.data,
            }}
          />
        )}
      </section>
    </div>
  );
};

export default TalkView;
