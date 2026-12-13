const LEADERSHIP = [
  {
    name: "Deependra Singh Shekhawat",
    role: "Founder & Chief Executive Officer",
    bio: "Extensive experience in corporate finance and global trade operations.",
    photo: "/team/deependra-singh-shekhawat.jpeg",
    linkedin: "https://www.linkedin.com/in/deependrasinghshekhawat/",
  },
  {
    name: "Reetam Chaudhury",
    role: "Chief Technology Officer",
    bio: "Materials science and sustainability expert leading technical innovation.",
    photo: "/team/reetam-chaudhury.jpeg",
    linkedin: "https://www.linkedin.com/in/reetamhrishichaudhury/",
  },
  {
    name: "Dr. Pramod Sharma",
    role: "Chief Innovation Officer",
    bio: "Researcher & chemical expert.",
    photo: "/team/pramod-sharma.png",
    linkedin: "https://www.linkedin.com/in/dr-pramod-kr-sharma-274085294/",
  },
  {
    name: "Dr. Mainak Palit",
    role: "Chief Product Officer",
    bio: "10+ years in experimental condensed matter physics — electron microscopy, cryogenics, ultra-high vacuum systems and low-dimensional materials.",
    photo: "/team/mainak-palit.jpeg",
    linkedin: "https://www.linkedin.com/in/mainak-palit-649a5942/",
  },
];

const MANAGEMENT = [
  {
    name: "Kushal Singh Rathore",
    role: "CCU Development",
    photo: "/team/kushal-singh-rathore.jpeg",
    linkedin: "https://www.linkedin.com/in/kushal-rathore-b756a7183/",
  },
  {
    name: "Dr. Supriya Tamta",
    role: "Head of Products",
    photo: "/team/supriya.jpeg",
    linkedin: "https://www.linkedin.com/in/dr-supriya-tamta-858a89222/",
  },
];

const ADVISORY = [
  {
    name: "Dr. LP Singh",
    role: "Director General, National Council for Cement & Building Materials — Government of India, IITR",
    photo: "/team/lp-singh.jpeg",
    linkedin: "https://www.linkedin.com/in/l-p-singh-abb15975/",
  },
  {
    name: "Mr. Samrat Sengupta",
    role: "Director Technical, ProClime",
    photo: "/team/samrat-sengupta.jpeg",
    linkedin: "https://www.linkedin.com/in/samratsengupta/",
  },
  {
    name: "Lt. Col. Monish Ahuja (Retd.)",
    role: "Managing Director, PRESPL",
    photo: "/team/monish-ahuja.jpeg",
    linkedin: "https://www.linkedin.com/in/lt-col-monish-ahuja-75317423/",
  },
];

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22 0H2C.9 0 0 .9 0 2v20c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2z"
      />
    </svg>
  );
}

function TeamCard({ person }) {
  return (
    <article className="team-card">
      <div className="team-photo-wrap">
        <img className="team-photo" src={person.photo} alt={person.name} />
        {person.linkedin ? (
          <a
            className="team-linkedin"
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${person.name} on LinkedIn`}
          >
            <LinkedInIcon />
          </a>
        ) : null}
      </div>
      <h4>{person.name}</h4>
      <p className="team-role">{person.role}</p>
      {person.bio ? <p className="team-bio">{person.bio}</p> : null}
    </article>
  );
}

export function TeamSlide() {
  return (
    <div className="slide team-slide">
      <div className="slide-ambient" aria-hidden="true">
        <div className="slide-blob slide-blob-green" />
        <div className="slide-blob slide-blob-orange" />
      </div>
      <div className="slide-scroll">
        <header className="slide-header">
          <p className="slide-eyebrow">08 / Team</p>
          <h1 className="slide-title">The people behind TraceXero</h1>
          <p className="slide-subtitle">
            Combined experience of 50+ years across finance, materials science,
            industrial engineering and climate policy.
          </p>
        </header>

        <h2 className="section-heading">Leadership team</h2>
        <div className="team-grid team-grid-leadership">
          {LEADERSHIP.map((p) => (
            <TeamCard person={p} key={p.name} />
          ))}
        </div>

        <h2 className="section-heading">Management &amp; operations</h2>
        <div className="team-grid team-grid-management">
          {MANAGEMENT.map((p) => (
            <TeamCard person={p} key={p.name} />
          ))}
        </div>

        <h2 className="section-heading">Advisory team</h2>
        <div className="team-grid team-grid-advisory">
          {ADVISORY.map((p) => (
            <TeamCard person={p} key={p.name} />
          ))}
        </div>
      </div>
    </div>
  );
}
