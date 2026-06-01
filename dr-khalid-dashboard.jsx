import { useState, useEffect } from "react";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "ti-layout-dashboard" },
  { id: "services", label: "Services", icon: "ti-briefcase" },
  { id: "species", label: "Species", icon: "ti-paw" },
  { id: "rearing", label: "Rearing Systems", icon: "ti-home-2" },
  { id: "support", label: "Support", icon: "ti-headset" },
  { id: "contact", label: "Contact", icon: "ti-user-circle" },
];

const kpis = [
  { label: "Active Clients", value: "142", delta: "+12 this month", icon: "ti-users", color: "#0F6E56" },
  { label: "Avg Daily Gain", value: "1.4 kg", delta: "+0.2 vs target", icon: "ti-trending-up", color: "#185FA5" },
  { label: "Consultations", value: "38", delta: "this quarter", icon: "ti-calendar-check", color: "#854F0B" },
  { label: "Goal Achieved", value: "87%", delta: "quarterly target", icon: "ti-target", color: "#993C1D" },
];

const targets = [
  { label: "Cattle weight gain program", progress: 91, color: "#1D9E75" },
  { label: "Sheep fattening enrollments", progress: 76, color: "#185FA5" },
  { label: "Farmer training sessions", progress: 63, color: "#BA7517" },
  { label: "Market-ready assessments", progress: 84, color: "#D85A30" },
];

const timeline = [
  { month: "Jan", event: "Q1 program launch — 40 new cattle clients", status: "done" },
  { month: "Mar", event: "Nutritional audit: feedlot batch #7", status: "done" },
  { month: "Apr", event: "Vaccination campaign — Hargeisa district", status: "done" },
  { month: "Jun", event: "Mid-year performance review", status: "active" },
  { month: "Aug", event: "Market-readiness assessments — Eid batch", status: "upcoming" },
  { month: "Oct", event: "Annual farmer training symposium", status: "upcoming" },
];

const services = [
  {
    icon: "ti-notebook",
    title: "Program Design",
    desc: "Custom fattening programs tailored to breed, age, and target market. Includes feed schedules, housing specs, and milestone targets.",
    tag: "Core",
    color: "#0F6E56",
    bg: "#E1F5EE",
  },
  {
    icon: "ti-flask",
    title: "Nutritional Analysis",
    desc: "Feed composition testing and ration balancing using locally available ingredients — hay, grain concentrates, and agro-industrial by-products.",
    tag: "Technical",
    color: "#185FA5",
    bg: "#E6F1FB",
  },
  {
    icon: "ti-vaccine",
    title: "Health & Vaccination",
    desc: "Disease prevention protocols, deworming schedules, and vaccination plans aligned with Somaliland veterinary guidelines.",
    tag: "Health",
    color: "#993C1D",
    bg: "#FAECE7",
  },
  {
    icon: "ti-chart-line",
    title: "Performance Tracking",
    desc: "Bi-weekly weight monitoring, feed conversion ratio analysis, and ADG reporting to benchmark progress against targets.",
    tag: "Analytics",
    color: "#854F0B",
    bg: "#FAEEDA",
  },
  {
    icon: "ti-building-store",
    title: "Market Readiness",
    desc: "Pre-sale assessment covering carcass quality grading, body condition scoring, and price optimisation for domestic and export markets.",
    tag: "Commercial",
    color: "#993556",
    bg: "#FBEAF0",
  },
  {
    icon: "ti-school",
    title: "Farmer Training",
    desc: "Hands-on workshops covering feeding management, animal handling, record keeping, and basic veterinary first aid for herders.",
    tag: "Education",
    color: "#3B6D11",
    bg: "#EAF3DE",
  },
];

const species = [
  {
    name: "Cattle",
    sci: "Bos taurus / Bos indicus",
    breeds: ["Somali Zebu", "Oromo Longhorn", "Cross-breeds"],
    adg: "0.8 – 1.6 kg/day",
    period: "90–180 days",
    icon: "🐄",
    tags: ["Beef", "Dairy"],
    color: "#0F6E56",
    bg: "#E1F5EE",
  },
  {
    name: "Sheep",
    sci: "Ovis aries",
    breeds: ["Blackhead Ogaden", "Somali Fat-tailed", "Berbera Blackhead"],
    adg: "150 – 300 g/day",
    period: "60–90 days",
    icon: "🐑",
    tags: ["Meat", "Export"],
    color: "#185FA5",
    bg: "#E6F1FB",
  },
  {
    name: "Goats",
    sci: "Capra hircus",
    breeds: ["Somali Galla", "Small East African", "Dhabarey"],
    adg: "100 – 200 g/day",
    period: "60–75 days",
    icon: "🐐",
    tags: ["Meat", "Milk"],
    color: "#854F0B",
    bg: "#FAEEDA",
  },
  {
    name: "Camels",
    sci: "Camelus dromedarius",
    breeds: ["Somali Dromedary", "Ogaden type"],
    adg: "0.5 – 1.0 kg/day",
    period: "120–240 days",
    icon: "🐪",
    tags: ["Meat", "Milk", "Export"],
    color: "#993C1D",
    bg: "#FAECE7",
  },
];

const rearing = [
  {
    name: "Intensive Feedlot",
    intensity: 5,
    desc: "Confined housing with full nutritional control. High input costs, maximum growth rates. Ideal for export-quality finishing.",
    features: ["High-density pens", "Formulated concentrate rations", "Daily health monitoring", "90–120 day cycles"],
    color: "#993C1D",
    bg: "#FAECE7",
    icon: "ti-building-factory",
  },
  {
    name: "Semi-Intensive",
    intensity: 3,
    desc: "Partial grazing combined with supplement feeding. Balances cost and performance for mid-scale operations.",
    features: ["Communal grazing by day", "Concentrate top-up at night", "Seasonal adaptability", "Lower capital cost"],
    color: "#185FA5",
    bg: "#E6F1FB",
    icon: "ti-home-2",
  },
  {
    name: "Agro-Pastoral",
    intensity: 2,
    desc: "Crop residue and by-product utilisation integrated with livestock. Common in peri-urban Hargeisa and farming belts.",
    features: ["Straw, stover & bran utilisation", "Low-cost supplementation", "Dual crop-livestock benefit", "Community-scale"],
    color: "#3B6D11",
    bg: "#EAF3DE",
    icon: "ti-plant",
  },
  {
    name: "Extensive Pastoral",
    intensity: 1,
    desc: "Traditional free-range herding across rangeland. Low input, seasonal, and deeply embedded in Somaliland's pastoral culture.",
    features: ["Natural rangeland grazing", "Seasonal migration", "Minimal supplementation", "Heritage breeds preserved"],
    color: "#854F0B",
    bg: "#FAEEDA",
    icon: "ti-mountain",
  },
];

const support = [
  {
    icon: "ti-message-circle",
    channel: "Live Chat",
    desc: "Real-time consultation via WhatsApp or Telegram for urgent field questions.",
    response: "< 2 hours",
    available: "7 days/week",
    color: "#0F6E56",
    bg: "#E1F5EE",
    action: "wa.me/25263XXXXXXX",
    actionLabel: "Open WhatsApp",
  },
  {
    icon: "ti-phone-call",
    channel: "Phone Consultation",
    desc: "Direct call with Dr. Khalid for detailed technical guidance and case reviews.",
    response: "Same day",
    available: "Sat – Thu, 8am–6pm",
    color: "#185FA5",
    bg: "#E6F1FB",
    action: "tel:+25263XXXXXXX",
    actionLabel: "Call Now",
  },
  {
    icon: "ti-mail",
    channel: "Email Support",
    desc: "Submit detailed reports, weight logs, or feed data for written expert analysis.",
    response: "24–48 hours",
    available: "All days",
    color: "#854F0B",
    bg: "#FAEEDA",
    action: "mailto:khalid@livestock-sl.com",
    actionLabel: "Send Email",
  },
  {
    icon: "ti-help-circle",
    channel: "FAQ Knowledge Base",
    desc: "Browse answered questions on feeding, diseases, vaccinations, and market prep.",
    response: "Instant",
    available: "24/7",
    color: "#993C1D",
    bg: "#FAECE7",
    action: "#faq",
    actionLabel: "Browse FAQ",
  },
];

function IntensityDots({ level }) {
  return (
    <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: i <= level ? "#2C2C2A" : "#D3D1C7",
            transition: "background 0.2s",
          }}
        />
      ))}
      <span style={{ fontSize: 11, color: "#888780", marginLeft: 4 }}>
        {["", "Minimal", "Low", "Medium", "High", "Maximum"][level]}
      </span>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    done: { label: "Complete", bg: "#EAF3DE", color: "#3B6D11" },
    active: { label: "In Progress", bg: "#E6F1FB", color: "#185FA5" },
    upcoming: { label: "Upcoming", bg: "#F1EFE8", color: "#5F5E5A" },
  };
  const s = map[status];
  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 500,
        padding: "2px 8px",
        borderRadius: 4,
        background: s.bg,
        color: s.color,
        whiteSpace: "nowrap",
      }}
    >
      {s.label}
    </span>
  );
}

function Dashboard() {
  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: 12,
          marginBottom: 24,
        }}
      >
        {kpis.map((k) => (
          <div
            key={k.label}
            style={{
              background: "#fff",
              border: "0.5px solid #D3D1C7",
              borderRadius: 12,
              padding: "14px 16px",
              borderTop: `3px solid ${k.color}`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: "#5F5E5A", fontWeight: 500 }}>{k.label}</span>
              <i className={`ti ${k.icon}`} style={{ fontSize: 16, color: k.color }} aria-hidden="true" />
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, color: "#2C2C2A", lineHeight: 1 }}>{k.value}</div>
            <div style={{ fontSize: 11, color: "#888780", marginTop: 4 }}>{k.delta}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <div style={{ background: "#fff", border: "0.5px solid #D3D1C7", borderRadius: 12, padding: "16px 18px" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#2C2C2A", marginBottom: 16 }}>
            Quarterly Targets
          </div>
          {targets.map((t) => (
            <div key={t.label} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 12, color: "#5F5E5A" }}>{t.label}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#2C2C2A" }}>{t.progress}%</span>
              </div>
              <div style={{ height: 6, background: "#F1EFE8", borderRadius: 3, overflow: "hidden" }}>
                <div
                  style={{
                    height: "100%",
                    width: `${t.progress}%`,
                    background: t.color,
                    borderRadius: 3,
                    transition: "width 1s ease",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: "#fff", border: "0.5px solid #D3D1C7", borderRadius: 12, padding: "16px 18px" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#2C2C2A", marginBottom: 16 }}>
            Project Timeline
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {timeline.map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#888780",
                    minWidth: 28,
                    textTransform: "uppercase",
                  }}
                >
                  {t.month}
                </span>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    flexShrink: 0,
                    background:
                      t.status === "done" ? "#1D9E75" : t.status === "active" ? "#185FA5" : "#D3D1C7",
                  }}
                />
                <span style={{ fontSize: 12, color: "#444441", flex: 1 }}>{t.event}</span>
                <StatusBadge status={t.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Services() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
      {services.map((s) => (
        <div
          key={s.title}
          style={{
            background: "#fff",
            border: "0.5px solid #D3D1C7",
            borderRadius: 12,
            padding: "16px 18px",
            transition: "box-shadow 0.2s, transform 0.2s",
            cursor: "default",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: s.bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
            }}
          >
            <i className={`ti ${s.icon}`} style={{ fontSize: 20, color: s.color }} aria-hidden="true" />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#2C2C2A" }}>{s.title}</span>
          </div>
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              padding: "2px 7px",
              borderRadius: 4,
              background: s.bg,
              color: s.color,
              display: "inline-block",
              marginBottom: 8,
            }}
          >
            {s.tag}
          </span>
          <p style={{ fontSize: 12, color: "#5F5E5A", lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
        </div>
      ))}
    </div>
  );
}

function Species() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
      {species.map((s) => (
        <div
          key={s.name}
          style={{ background: "#fff", border: "0.5px solid #D3D1C7", borderRadius: 12, padding: "18px 20px" }}
        >
          <div style={{ fontSize: 36, marginBottom: 10 }}>{s.icon}</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#2C2C2A" }}>{s.name}</div>
          <div style={{ fontSize: 11, color: "#888780", fontStyle: "italic", marginBottom: 12 }}>{s.sci}</div>
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 14 }}>
            {s.tags.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  padding: "2px 8px",
                  borderRadius: 20,
                  background: s.bg,
                  color: s.color,
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <div style={{ borderTop: "0.5px solid #D3D1C7", paddingTop: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 11, color: "#888780" }}>Avg Daily Gain</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: s.color }}>{s.adg}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 11, color: "#888780" }}>Fattening Period</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: "#2C2C2A" }}>{s.period}</span>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "#888780", marginBottom: 4 }}>Common Breeds</div>
              {s.breeds.map((b) => (
                <div key={b} style={{ fontSize: 11, color: "#444441", padding: "2px 0", display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 4, height: 4, borderRadius: "50%", background: s.color, flexShrink: 0 }} />
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Rearing() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
      {rearing.map((r) => (
        <div
          key={r.name}
          style={{ background: "#fff", border: "0.5px solid #D3D1C7", borderRadius: 12, padding: "18px 20px" }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: r.bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
            }}
          >
            <i className={`ti ${r.icon}`} style={{ fontSize: 22, color: r.color }} aria-hidden="true" />
          </div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#2C2C2A", marginBottom: 6 }}>{r.name}</div>
          <IntensityDots level={r.intensity} />
          <p style={{ fontSize: 12, color: "#5F5E5A", lineHeight: 1.6, margin: "10px 0 14px" }}>{r.desc}</p>
          <div style={{ borderTop: "0.5px solid #D3D1C7", paddingTop: 12 }}>
            {r.features.map((f) => (
              <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: 6, marginBottom: 5 }}>
                <i className="ti ti-check" style={{ fontSize: 13, color: r.color, flexShrink: 0, marginTop: 1 }} aria-hidden="true" />
                <span style={{ fontSize: 11, color: "#444441" }}>{f}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Support() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
      {support.map((s) => (
        <div
          key={s.channel}
          style={{
            background: "#fff",
            border: "0.5px solid #D3D1C7",
            borderRadius: 12,
            padding: "18px 20px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: s.bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
            }}
          >
            <i className={`ti ${s.icon}`} style={{ fontSize: 22, color: s.color }} aria-hidden="true" />
          </div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#2C2C2A", marginBottom: 6 }}>{s.channel}</div>
          <p style={{ fontSize: 12, color: "#5F5E5A", lineHeight: 1.6, margin: "0 0 12px", flex: 1 }}>{s.desc}</p>
          <div style={{ borderTop: "0.5px solid #D3D1C7", paddingTop: 12, marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
              <span style={{ fontSize: 11, color: "#888780" }}>Response time</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: s.color }}>{s.response}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 11, color: "#888780" }}>Availability</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#2C2C2A" }}>{s.available}</span>
            </div>
          </div>
          <a
            href={s.action}
            style={{
              display: "block",
              textAlign: "center",
              padding: "8px",
              borderRadius: 8,
              border: `1px solid ${s.color}`,
              color: s.color,
              fontSize: 12,
              fontWeight: 600,
              textDecoration: "none",
              background: s.bg,
              transition: "opacity 0.15s",
            }}
          >
            {s.actionLabel}
          </a>
        </div>
      ))}
    </div>
  );
}

function Contact() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <div style={{ background: "#fff", border: "0.5px solid #D3D1C7", borderRadius: 12, padding: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              background: "#E1F5EE",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 700,
              color: "#0F6E56",
            }}
          >
            KA
          </div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 700, color: "#2C2C2A" }}>Dr. Khalid Ahmed</div>
            <div style={{ fontSize: 12, color: "#5F5E5A" }}>BSc Animal Science · MSc Livestock Production</div>
            <div style={{ fontSize: 11, color: "#888780" }}>Registered Veterinary Consultant — Somaliland</div>
          </div>
        </div>

        <div style={{ borderTop: "0.5px solid #D3D1C7", paddingTop: 16 }}>
          {[
            { icon: "ti-phone", label: "Phone", value: "+252 63 XXX XXXX" },
            { icon: "ti-mail", label: "Email", value: "khalid@livestock-sl.com" },
            { icon: "ti-map-pin", label: "Office", value: "26 June Road, Hargeisa, Somaliland" },
            { icon: "ti-clock", label: "Office Hours", value: "Sat – Thu · 8:00 AM – 6:00 PM" },
          ].map((item) => (
            <div
              key={item.label}
              style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12 }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  background: "#F1EFE8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <i className={`ti ${item.icon}`} style={{ fontSize: 15, color: "#5F5E5A" }} aria-hidden="true" />
              </div>
              <div>
                <div style={{ fontSize: 10, color: "#888780", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 13, color: "#2C2C2A", fontWeight: 500 }}>{item.value}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          {["WhatsApp", "Telegram", "Email"].map((channel) => (
            <button
              key={channel}
              style={{
                flex: 1,
                padding: "7px 0",
                borderRadius: 8,
                border: "0.5px solid #D3D1C7",
                background: "#F1EFE8",
                fontSize: 11,
                fontWeight: 600,
                color: "#444441",
                cursor: "pointer",
              }}
            >
              {channel}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ background: "#fff", border: "0.5px solid #D3D1C7", borderRadius: 12, padding: "18px 20px" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#2C2C2A", marginBottom: 14 }}>Credentials & Expertise</div>
          {[
            { label: "Livestock Fattening Systems", yrs: "12 yrs" },
            { label: "Ruminant Nutrition", yrs: "10 yrs" },
            { label: "Pastoral Development", yrs: "8 yrs" },
            { label: "Veterinary Extension", yrs: "6 yrs" },
          ].map((c) => (
            <div key={c.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontSize: 12, color: "#444441" }}>{c.label}</span>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  background: "#E1F5EE",
                  color: "#0F6E56",
                  padding: "2px 8px",
                  borderRadius: 20,
                }}
              >
                {c.yrs}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            background: "#E1F5EE",
            border: "0.5px solid #9FE1CB",
            borderRadius: 12,
            padding: "18px 20px",
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 600, color: "#085041", marginBottom: 8 }}>
            <i className="ti ti-map-pin" style={{ marginRight: 6, fontSize: 15 }} aria-hidden="true" />
            Office Location
          </div>
          <p style={{ fontSize: 12, color: "#0F6E56", margin: "0 0 6px", lineHeight: 1.6 }}>
            26 June Road, Near Hargeisa Central Market
          </p>
          <p style={{ fontSize: 11, color: "#1D9E75", margin: 0 }}>Hargeisa, Woqooyi Galbeed, Somaliland</p>
          <div
            style={{
              marginTop: 12,
              height: 100,
              borderRadius: 8,
              background: "#9FE1CB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <i className="ti ti-map-2" style={{ fontSize: 28, color: "#085041" }} aria-hidden="true" />
              <div style={{ fontSize: 11, color: "#085041", marginTop: 4 }}>Hargeisa, Somaliland</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const sectionTitles = {
    dashboard: "Overview Dashboard",
    services: "Consulting Services",
    species: "Livestock Species",
    rearing: "Rearing Systems",
    support: "Customer Support",
    contact: "Contact & Profile",
  };

  const content = {
    dashboard: <Dashboard />,
    services: <Services />,
    species: <Species />,
    rearing: <Rearing />,
    support: <Support />,
    contact: <Contact />,
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "'Söhne', 'DM Sans', 'Inter', system-ui, sans-serif",
        background: "#F1EFE8",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: sidebarOpen ? 220 : 60,
          background: "#fff",
          borderRight: "0.5px solid #D3D1C7",
          display: "flex",
          flexDirection: "column",
          transition: "width 0.25s ease",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            padding: "18px 14px 16px",
            borderBottom: "0.5px solid #D3D1C7",
            display: "flex",
            alignItems: "center",
            gap: 10,
            minHeight: 62,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: "#E1F5EE",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              fontSize: 16,
            }}
          >
            🐄
          </div>
          {sidebarOpen && (
            <div style={{ overflow: "hidden" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2A", whiteSpace: "nowrap" }}>
                Livestock Consult
              </div>
              <div style={{ fontSize: 10, color: "#888780", whiteSpace: "nowrap" }}>Dr. Khalid · Hargeisa</div>
            </div>
          )}
        </div>

        <nav style={{ flex: 1, padding: "10px 8px" }}>
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => setActive(n.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                width: "100%",
                padding: "9px 10px",
                borderRadius: 8,
                border: "none",
                background: active === n.id ? "#E1F5EE" : "transparent",
                color: active === n.id ? "#0F6E56" : "#5F5E5A",
                fontSize: 13,
                fontWeight: active === n.id ? 600 : 400,
                cursor: "pointer",
                textAlign: "left",
                whiteSpace: "nowrap",
                transition: "background 0.15s, color 0.15s",
                marginBottom: 2,
              }}
            >
              <i className={`ti ${n.icon}`} style={{ fontSize: 18, flexShrink: 0 }} aria-hidden="true" />
              {sidebarOpen && n.label}
            </button>
          ))}
        </nav>

        <div style={{ padding: "10px 8px", borderTop: "0.5px solid #D3D1C7" }}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: sidebarOpen ? "flex-end" : "center",
              width: "100%",
              padding: "8px 10px",
              border: "none",
              background: "transparent",
              color: "#888780",
              cursor: "pointer",
              borderRadius: 8,
            }}
          >
            <i
              className={`ti ${sidebarOpen ? "ti-chevron-left" : "ti-chevron-right"}`}
              style={{ fontSize: 16 }}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Header */}
        <div
          style={{
            background: "#fff",
            borderBottom: "0.5px solid #D3D1C7",
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            minHeight: 62,
          }}
        >
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#2C2C2A" }}>{sectionTitles[active]}</div>
            <div style={{ fontSize: 11, color: "#888780" }}>Livestock Fattening Consultancy · Hargeisa, Somaliland</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                fontSize: 11,
                background: "#E1F5EE",
                color: "#0F6E56",
                fontWeight: 600,
                padding: "4px 10px",
                borderRadius: 20,
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#1D9E75" }} />
              Active
            </div>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: "#E1F5EE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 700,
                color: "#0F6E56",
              }}
            >
              KA
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: 24, overflowY: "auto" }}>
          {content[active]}
        </div>
      </div>
    </div>
  );
}
