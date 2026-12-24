import { teamRoles } from "@/data/site";

export function Team() {
  return (
    <section className="team-section" id="team" aria-labelledby="team-title">
      <div className="section-wrap team-inner">
        <div className="team-heading reveal">
          <p className="eyebrow">OUR TEAM</p>
          <h2 id="team-title">
            Many disciplines. <span>One direction.</span>
          </h2>
          <p>Role-based capabilities, brought together around the work.</p>
        </div>
        <div className="team-grid">
          {teamRoles.map((role, index) => {
            const Icon = role.icon;
            return (
              <article className="team-role reveal" key={role.name}>
                <span className="team-role-index">0{index + 1}</span>
                <div className="team-role-icon">
                  <Icon size={20} strokeWidth={1.7} />
                </div>
                <h3>{role.name}</h3>
                <span className="role-label">ROLE / CAPABILITY</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
