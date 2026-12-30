import { contactAPI } from "../api/contact/api";
import avatar from "../assets/images/robot.webp";
import { ContactItem } from "../components/contact/ContactItem";
import "./ContactPage.css";

export function ContactPage() {
  const medias = contactAPI.getAll();

  const socialMedias = medias.map(
    (media) => media.url && <ContactItem key={media.id} media={media} />,
  );

  return (
    <>
      <div className="contact__avatar">
        <img src={avatar} alt="robot with a happy face saluting" />
      </div>
      <h1 className="contact__name">Alexandru Ban</h1>
      <div className="contact__media">{socialMedias}</div>
    </>
  );
}
