import Image from 'next/image';

export default function TeamCard({ member }) {
  return (
    <article className="team-card">
      <div className="team-img">
        <Image src={member.image} alt={`Portrait of ${member.name}`} fill sizes="(max-width: 576px) 100vw, (max-width: 992px) 50vw, 25vw" />
      </div>
      <div className="team-body">
        <h3 className="team-name">{member.name}</h3>
        <p className="team-role">{member.role}</p>
        <p className="team-bio">{member.bio}</p>
      </div>
    </article>
  );
}
