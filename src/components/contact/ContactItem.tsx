import type { Media } from "../../models/media";
import { getIconByKey } from "../../utils/icons";
import "./ContactItem.css";

export type ContactItemProps = {
  media: Media;
};

export function ContactItem({ media }: ContactItemProps) {
  const MediaIcon = getIconByKey(media.iconKey);

  return (
    <div className="item__wrapper">
      <a className="item__url" href={media.url}>
        <h1 className="item__name">{media.name}</h1>
        {MediaIcon && <MediaIcon className="item__icon" />}
      </a>
    </div>
  );
}
