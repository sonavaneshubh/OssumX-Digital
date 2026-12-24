import { capabilityItems } from "@/data/site";

export function Capabilities() {
  return (
    <section className="capabilities" aria-label="Our capabilities">
      <div className="capabilities-inner">
        <span className="capabilities-label">WHAT WE DO</span>
        {capabilityItems.map((item) => (
          <span className="capability-item" key={item}>
            <span className="capability-dot" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
