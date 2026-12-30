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
    <div className="contact__wrapper">
      <div className="contact__avatar">
        <img src={avatar} alt="robot with a happy face saluting" />
      </div>
      <a className="contact__email" href="mailto:alexandruban9815@gmail.com">
        alexandruban9815@gmail.com
      </a>

      <div className="contact__social">
        <span className="social__text"> You can also find me here</span>
        <div className="social__media">{socialMedias}</div>
      </div>
    </div>
  );
}
