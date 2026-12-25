import { MdArrowOutward } from "react-icons/md";
import { certificationGroups } from "../data/certifications";
import "./styles/Certifications.css";

const Certifications = () => (
  <section className="certs-section section-container" id="certifications">
    <h2>Certifications</h2>
    <p className="certs-intro">Names with an arrow open the certificate or the issuer's page.</p>
    <div className="certs-columns">
      {certificationGroups.map((group) => (
        <div key={group.title}>
          <h3>{group.title}</h3>
          <ul>
            {group.items.map((cert) => (
              <li key={`${cert.issuer}-${cert.name}`}>
                {cert.url ? (
                  <a href={cert.url} target="_blank" rel="noopener noreferrer" data-cursor="disable">
                    {cert.name}
                    <MdArrowOutward aria-hidden="true" />
                  </a>
                ) : (
                  <span className="cert-title">{cert.name}</span>
                )}
                <span className="cert-issuer">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Certifications;
