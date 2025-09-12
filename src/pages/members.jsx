import React, { useEffect, useState } from 'react';
import './styles/Members.css';

export default function Members() {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    fetch('https://dance-polaris-backend-production-2394.up.railway.app/api/members')
      .then(res => res.json())
      .then(data => setMembers(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="members-page">
      <h1>members</h1>
      <div className="member-grid">
        {members.map(member => (
          <div className="member-card" key={member.id}>
            <img src={member.photo_url} alt={member.name} className="member-photo" />
            <h2>{member.name}</h2>
            <p>{member.role}</p>
            <div className="member-socials">
              {member.instagram && (
                <a
                  href={`https://instagram.com/${member.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {member.instagram.startsWith('@') ? member.instagram : `@${member.instagram}`}
                </a>
              )}

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
