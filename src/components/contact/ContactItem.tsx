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
        {MediaIcon && <MediaIcon className="item__icon" />}
        <span className="item__name">{media.name}</span>
      </a>
    </div>
  );
}
