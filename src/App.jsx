import { useState, useEffect } from "react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend, PieChart, Pie, Cell
} from "recharts";

// ── Palette ──────────────────────────────────────────────────────────────────
const C = {
  blue: "#1D6FF3",
  blueDark: "#1558CC",
  blueLight: "#EBF2FF",
  blueMid: "#3B82F6",
  teal: "#0EA5E9",
  slate: "#1E293B",
  slateM: "#475569",
  slateL: "#94A3B8",
  border: "#E2E8F0",
  bg: "#F8FAFC",
  white: "#FFFFFF",
  green: "#10B981",
  amber: "#F59E0B",
  red: "#EF4444",
  purple: "#8B5CF6",
};

// ── Mock Data ─────────────────────────────────────────────────────────────────
const engagementTrend = [
  { month: "Aug", score: 68, benchmark: 72 },
  { month: "Sep", score: 71, benchmark: 72 },
  { month: "Oct", score: 69, benchmark: 73 },
  { month: "Nov", score: 74, benchmark: 73 },
  { month: "Dec", score: 72, benchmark: 74 },
  { month: "Jan", score: 78, benchmark: 74 },
  { month: "Feb", score: 76, benchmark: 75 },
  { month: "Mar", score: 81, benchmark: 75 },
  { month: "Apr", score: 83, benchmark: 76 },
  { month: "May", score: 85, benchmark: 76 },
];

const departmentData = [
  { dept: "Engineering", score: 88, headcount: 142, atRisk: 4 },
  { dept: "Sales", score: 71, headcount: 89, atRisk: 12 },
  { dept: "Operations", score: 79, headcount: 203, atRisk: 7 },
  { dept: "HR", score: 91, headcount: 34, atRisk: 1 },
  { dept: "Finance", score: 76, headcount: 56, atRisk: 5 },
  { dept: "Marketing", score: 84, headcount: 47, atRisk: 2 },
];

const cohortData = [
  { name: "0–1 yr", engagement: 82, wellbeing: 79, productivity: 77 },
  { name: "1–3 yrs", engagement: 85, wellbeing: 81, productivity: 84 },
  { name: "3–5 yrs", engagement: 78, wellbeing: 75, productivity: 88 },
  { name: "5–10 yrs", engagement: 72, wellbeing: 70, productivity: 86 },
  { name: "10+ yrs", engagement: 69, wellbeing: 68, productivity: 82 },
];

const weeklySubmissions = [
  { week: "W1", submitted: 87, total: 100 },
  { week: "W2", submitted: 91, total: 100 },
  { week: "W3", submitted: 78, total: 100 },
  { week: "W4", submitted: 95, total: 100 },
  { week: "W5", submitted: 88, total: 100 },
  { week: "W6", submitted: 93, total: 100 },
];

const distributionData = [
  { name: "Thriving", value: 38, color: C.green },
  { name: "Stable", value: 41, color: C.blueMid },
  { name: "At Risk", value: 14, color: C.amber },
  { name: "Critical", value: 7, color: C.red },
];

const radarData = [
  { subject: "Engagement", A: 85, B: 70 },
  { subject: "Wellbeing", A: 78, B: 65 },
  { subject: "Productivity", A: 88, B: 74 },
  { subject: "Retention Risk", A: 72, B: 60 },
  { subject: "Team Cohesion", A: 81, B: 68 },
  { subject: "Work-Life", A: 74, B: 71 },
];

const alerts = [
  { id: 1, severity: "critical", dept: "Sales", message: "Engagement score dropped 11pts in 2 weeks", time: "2h ago" },
  { id: 2, severity: "warning", dept: "Finance", message: "Submission rate below 65% for 3 consecutive weeks", time: "5h ago" },
  { id: 3, severity: "warning", dept: "Operations", message: "Workload index exceeds threshold (>85) for 8 employees", time: "1d ago" },
  { id: 4, severity: "info", dept: "Engineering", message: "New all-time high engagement score recorded: 88", time: "2d ago" },
  { id: 5, severity: "critical", dept: "Sales", message: "3 employees flagged for burnout risk pattern", time: "2d ago" },
];

const predictiveInsights = [
  { label: "Projected Q3 Engagement", value: "87", delta: "+4.2", trend: "up" },
  { label: "Estimated Attrition Risk (90d)", value: "6.4%", delta: "-1.1%", trend: "down-good" },
  { label: "Burnout Probability (Sales)", value: "High", delta: "↑ Escalating", trend: "up-bad" },
  { label: "Predicted Submission Rate", value: "91%", delta: "+3%", trend: "up" },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
const severityConfig = {
  critical: { bg: "#FEF2F2", border: "#FCA5A5", dot: C.red, label: "Critical" },
  warning: { bg: "#FFFBEB", border: "#FCD34D", dot: C.amber, label: "Warning" },
  info: { bg: "#EFF6FF", border: "#93C5FD", dot: C.blue, label: "Info" },
};

const scoreColor = (s) => s >= 80 ? C.green : s >= 70 ? C.blue : s >= 60 ? C.amber : C.red;

// ── Sub-components ────────────────────────────────────────────────────────────
function KpiCard({ label, value, sub, delta, positive, icon }) {
  return (
    <div style={{
      background: C.white, borderRadius: 14, border: `1px solid ${C.border}`,
      padding: "20px 24px", display: "flex", flexDirection: "column", gap: 8,
      boxShadow: "0 1px 4px rgba(0,0,0,0.05)"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ fontSize: 13, color: C.slateM, fontWeight: 500, letterSpacing: "0.01em" }}>{label}</span>
        <span style={{ fontSize: 20 }}>{icon}</span>
      </div>
      <div style={{ fontSize: 32, fontWeight: 700, color: C.slate, lineHeight: 1 }}>{value}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {delta && (
          <span style={{
            fontSize: 12, fontWeight: 600, padding: "2px 8px", borderRadius: 99,
            background: positive ? "#D1FAE5" : "#FEE2E2",
            color: positive ? C.green : C.red
          }}>{delta}</span>
        )}
        {sub && <span style={{ fontSize: 12, color: C.slateL }}>{sub}</span>}
      </div>
    </div>
  );
}

function SectionHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 16 }}>
      <div>
        <div style={{ fontSize: 16, fontWeight: 700, color: C.slate }}>{title}</div>
        {subtitle && <div style={{ fontSize: 13, color: C.slateM, marginTop: 2 }}>{subtitle}</div>}
      </div>
      {action && (
        <button style={{
          fontSize: 12, color: C.blue, background: C.blueLight, border: "none",
          padding: "6px 14px", borderRadius: 8, cursor: "pointer", fontWeight: 600
        }}>{action}</button>
      )}
    </div>
  );
}

function Card({ children, style = {} }) {
  return (
    <div style={{
      background: C.white, borderRadius: 14, border: `1px solid ${C.border}`,
      padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.05)", ...style
    }}>
      {children}
    </div>
  );
}

// ── Nav Tabs ──────────────────────────────────────────────────────────────────
const NAV = ["Overview", "Departments", "Cohorts", "Alerts", "Predictive", "Reports"];

// ── Main Component ────────────────────────────────────────────────────────────
export default function WorkforceDashboard() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [alertFilter, setAlertFilter] = useState("all");
  const [animIn, setAnimIn] = useState(false);

  useEffect(() => {
    setAnimIn(false);
    const t = setTimeout(() => setAnimIn(true), 50);
    return () => clearTimeout(t);
  }, [activeTab]);

  const filteredAlerts = alertFilter === "all"
    ? alerts
    : alerts.filter(a => a.severity === alertFilter);

  return (
    <div style={{
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      background: C.bg, minHeight: "100vh", display: "flex",
      color: C.slate, fontSize: 14
    }}>
      {/* Sidebar */}
      <aside style={{
        width: sidebarOpen ? 228 : 64, background: C.white,
        borderRight: `1px solid ${C.border}`, display: "flex",
        flexDirection: "column", transition: "width 0.25s ease",
        flexShrink: 0, position: "sticky", top: 0, height: "100vh", overflow: "hidden"
      }}>
        {/* Logo */}
        <div style={{
          padding: "20px 20px 16px", borderBottom: `1px solid ${C.border}`,
          display: "flex", alignItems: "center", gap: 10
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: `linear-gradient(135deg, ${C.blue}, ${C.teal})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0
          }}>
            <span style={{ color: "#fff", fontSize: 14, fontWeight: 800 }}>W</span>
          </div>
          {sidebarOpen && (
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.slate }}>WorkPulse</div>
              <div style={{ fontSize: 11, color: C.slateL }}>Analytics Platform</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav style={{ padding: "12px 10px", flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
          {[
            { label: "Overview", icon: "⬛" },
            { label: "Departments", icon: "🏢" },
            { label: "Cohorts", icon: "👥" },
            { label: "Alerts", icon: "🔔" },
            { label: "Predictive", icon: "📈" },
            { label: "Reports", icon: "📄" },
          ].map(({ label, icon }) => (
            <button
              key={label}
              onClick={() => setActiveTab(label)}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "10px 12px", borderRadius: 9, border: "none", cursor: "pointer",
                background: activeTab === label ? C.blueLight : "transparent",
                color: activeTab === label ? C.blue : C.slateM,
                fontWeight: activeTab === label ? 700 : 500,
                fontSize: 13, transition: "all 0.15s", textAlign: "left", width: "100%"
              }}
            >
              <span style={{ fontSize: 15, flexShrink: 0 }}>{icon}</span>
              {sidebarOpen && <span>{label}</span>}
              {sidebarOpen && activeTab === label && (
                <span style={{
                  marginLeft: "auto", width: 6, height: 6, borderRadius: "50%",
                  background: C.blue, flexShrink: 0
                }} />
              )}
            </button>
          ))}
        </nav>

        {/* User */}
        <div style={{
          padding: "14px 14px", borderTop: `1px solid ${C.border}`,
          display: "flex", alignItems: "center", gap: 10
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
            background: `linear-gradient(135deg, ${C.blue}, ${C.purple})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, color: "#fff", fontWeight: 700
          }}>AJ</div>
          {sidebarOpen && (
            <div style={{ overflow: "hidden" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.slate, whiteSpace: "nowrap" }}>Admin</div>
              <div style={{ fontSize: 11, color: C.slateL, whiteSpace: "nowrap" }}>Super Admin</div>
            </div>
          )}
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Topbar */}
        <header style={{
          background: C.white, borderBottom: `1px solid ${C.border}`,
          padding: "0 28px", height: 60, display: "flex",
          alignItems: "center", justifyContent: "space-between",
          position: "sticky", top: 0, zIndex: 10
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button
              onClick={() => setSidebarOpen(o => !o)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: C.slateM, fontSize: 18, padding: 4
              }}
            >☰</button>
            <div>
              <span style={{ fontWeight: 700, fontSize: 16, color: C.slate }}>{activeTab}</span>
              <span style={{ color: C.slateL, margin: "0 8px" }}>·</span>
              <span style={{ color: C.slateL, fontSize: 13 }}>May 2026</span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              background: "#FEF2F2", border: "1px solid #FCA5A5", borderRadius: 8,
              padding: "5px 12px", fontSize: 12, color: C.red, fontWeight: 600,
              display: "flex", alignItems: "center", gap: 6
            }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: C.red, display: "inline-block" }} />
              2 Critical Alerts
            </div>
            <button style={{
              background: C.blue, color: "#fff", border: "none",
              padding: "7px 16px", borderRadius: 8, cursor: "pointer",
              fontSize: 13, fontWeight: 600
            }}>Export Report</button>
          </div>
        </header>

        {/* Content */}
        <div style={{
          padding: "28px 28px 40px", flex: 1,
          opacity: animIn ? 1 : 0,
          transform: animIn ? "translateY(0)" : "translateY(8px)",
          transition: "opacity 0.3s ease, transform 0.3s ease"
        }}>

          {/* ── OVERVIEW ── */}
          {activeTab === "Overview" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {/* KPIs */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                <KpiCard label="Overall Wellness Index" value="85" sub="vs 76 last quarter" delta="+11.8%" positive icon="💙" />
                <KpiCard label="Active Employees" value="571" sub="of 600 enrolled" delta="+2.3%" positive icon="👥" />
                <KpiCard label="Avg. Submission Rate" value="89%" sub="past 6 weeks" delta="-2%" positive={false} icon="📋" />
                <KpiCard label="At-Risk Employees" value="31" sub="across all depts" delta="-8 this month" positive icon="⚠️" />
              </div>

              {/* Charts row 1 */}
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
                <Card>
                  <SectionHeader title="Engagement Score Trend" subtitle="Organization vs Industry Benchmark" action="View Details" />
                  <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={engagementTrend}>
                      <defs>
                        <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={C.blue} stopOpacity={0.15} />
                          <stop offset="95%" stopColor={C.blue} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                      <XAxis dataKey="month" tick={{ fontSize: 12, fill: C.slateL }} axisLine={false} tickLine={false} />
                      <YAxis domain={[60, 95]} tick={{ fontSize: 12, fill: C.slateL }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 13 }} />
                      <Legend />
                      <Area type="monotone" dataKey="score" name="Your Org" stroke={C.blue} strokeWidth={2.5} fill="url(#blueGrad)" dot={{ r: 3, fill: C.blue }} />
                      <Line type="monotone" dataKey="benchmark" name="Benchmark" stroke={C.slateL} strokeWidth={1.5} strokeDasharray="5 4" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </Card>

                <Card>
                  <SectionHeader title="Score Distribution" subtitle="Current snapshot" />
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie data={distributionData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                        {distributionData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => `${v}%`} contentStyle={{ borderRadius: 8, fontSize: 13 }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
                    {distributionData.map(d => (
                      <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12 }}>
                        <span style={{ width: 8, height: 8, borderRadius: "50%", background: d.color, flexShrink: 0 }} />
                        <span style={{ color: C.slateM }}>{d.name}</span>
                        <span style={{ fontWeight: 700, color: C.slate }}>{d.value}%</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Charts row 2 */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <Card>
                  <SectionHeader title="Weekly Submission Rate" subtitle="Last 6 weeks" />
                  <ResponsiveContainer width="100%" height={190}>
                    <BarChart data={weeklySubmissions} barSize={28}>
                      <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
                      <XAxis dataKey="week" tick={{ fontSize: 12, fill: C.slateL }} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: C.slateL }} axisLine={false} tickLine={false} />
                      <Tooltip formatter={(v) => `${v}%`} contentStyle={{ borderRadius: 8, fontSize: 13 }} />
                      <Bar dataKey="submitted" name="Submitted %" fill={C.blue} radius={[5, 5, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>

                <Card>
                  <SectionHeader title="Multidimensional Radar" subtitle="This month vs last month" />
                  <ResponsiveContainer width="100%" height={190}>
                    <RadarChart data={radarData}>
                      <PolarGrid stroke={C.border} />
                      <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: C.slateM }} />
                      <Radar name="This Month" dataKey="A" stroke={C.blue} fill={C.blue} fillOpacity={0.15} strokeWidth={2} />
                      <Radar name="Last Month" dataKey="B" stroke={C.slateL} fill={C.slateL} fillOpacity={0.08} strokeWidth={1.5} strokeDasharray="4 3" />
                      <Legend iconType="circle" iconSize={8} />
                    </RadarChart>
                  </ResponsiveContainer>
                </Card>
              </div>
            </div>
          )}

          {/* ── DEPARTMENTS ── */}
          {activeTab === "Departments" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <Card>
                <SectionHeader title="Department Performance" subtitle="Wellness scores and headcount breakdown" action="Export CSV" />
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={departmentData} barSize={36} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12, fill: C.slateL }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="dept" tick={{ fontSize: 13, fill: C.slateM }} axisLine={false} tickLine={false} width={90} />
                    <Tooltip contentStyle={{ borderRadius: 8, fontSize: 13 }} />
                    <Bar dataKey="score" name="Wellness Score" radius={[0, 6, 6, 0]}>
                      {departmentData.map((entry) => (
                        <Cell key={entry.dept} fill={scoreColor(entry.score)} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                {departmentData.map(d => (
                  <Card key={d.dept}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 15, color: C.slate }}>{d.dept}</div>
                        <div style={{ color: C.slateL, fontSize: 12, marginTop: 2 }}>{d.headcount} employees</div>
                      </div>
                      <div style={{
                        fontSize: 22, fontWeight: 800, color: scoreColor(d.score)
                      }}>{d.score}</div>
                    </div>
                    <div style={{ height: 6, background: C.border, borderRadius: 99, overflow: "hidden" }}>
                      <div style={{
                        height: "100%", borderRadius: 99, width: `${d.score}%`,
                        background: scoreColor(d.score), transition: "width 0.6s ease"
                      }} />
                    </div>
                    <div style={{ marginTop: 10, fontSize: 12, color: d.atRisk > 8 ? C.red : C.slateM }}>
                      {d.atRisk > 0 ? `⚠️ ${d.atRisk} at-risk employees` : "✅ No flags"}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ── COHORTS ── */}
          {activeTab === "Cohorts" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <Card>
                <SectionHeader title="Cohort Analysis by Tenure" subtitle="Engagement, wellbeing, and productivity across tenure groups" action="Configure Cohorts" />
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={cohortData} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: C.slateL }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: C.slateL }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 8, fontSize: 13 }} />
                    <Legend iconType="circle" iconSize={8} />
                    <Bar dataKey="engagement" name="Engagement" fill={C.blue} radius={[4, 4, 0, 0]} barSize={18} />
                    <Bar dataKey="wellbeing" name="Wellbeing" fill={C.teal} radius={[4, 4, 0, 0]} barSize={18} />
                    <Bar dataKey="productivity" name="Productivity" fill={C.purple} radius={[4, 4, 0, 0]} barSize={18} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card>
                <SectionHeader title="Cohort Insights" subtitle="Automated observations" />
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    { icon: "🔍", text: "Employees in the 5–10 year tenure band show the steepest drop in engagement (-13 pts vs 1–3yr cohort). Consider targeted retention programs." },
                    { icon: "📊", text: "Productivity peaks in the 3–5yr cohort (88) but engagement begins declining — a leading indicator of future attrition." },
                    { icon: "✅", text: "New hires (0–1yr) show strong wellbeing scores (79), suggesting effective onboarding. Maintain this momentum." },
                    { icon: "⚠️", text: "10+ year employees have the lowest wellbeing and engagement scores across all dimensions — schedule executive review." },
                  ].map((item, i) => (
                    <div key={i} style={{
                      display: "flex", gap: 12, padding: "12px 16px",
                      background: C.bg, borderRadius: 10, border: `1px solid ${C.border}`
                    }}>
                      <span style={{ fontSize: 18 }}>{item.icon}</span>
                      <span style={{ color: C.slateM, lineHeight: 1.5 }}>{item.text}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {/* ── ALERTS ── */}
          {activeTab === "Alerts" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "flex", gap: 10 }}>
                {["all", "critical", "warning", "info"].map(f => (
                  <button key={f} onClick={() => setAlertFilter(f)} style={{
                    padding: "7px 18px", borderRadius: 8, border: `1px solid ${alertFilter === f ? C.blue : C.border}`,
                    background: alertFilter === f ? C.blueLight : C.white,
                    color: alertFilter === f ? C.blue : C.slateM,
                    fontWeight: alertFilter === f ? 700 : 500, fontSize: 13, cursor: "pointer",
                    textTransform: "capitalize"
                  }}>{f}</button>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {filteredAlerts.map(alert => {
                  const cfg = severityConfig[alert.severity];
                  return (
                    <div key={alert.id} style={{
                      background: cfg.bg, border: `1px solid ${cfg.border}`,
                      borderRadius: 12, padding: "14px 18px",
                      display: "flex", alignItems: "center", gap: 14
                    }}>
                      <div style={{
                        width: 10, height: 10, borderRadius: "50%",
                        background: cfg.dot, flexShrink: 0,
                        boxShadow: `0 0 0 3px ${cfg.border}`
                      }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                          <span style={{
                            fontSize: 11, fontWeight: 700, textTransform: "uppercase",
                            color: cfg.dot, letterSpacing: "0.05em"
                          }}>{cfg.label}</span>
                          <span style={{
                            background: C.border, borderRadius: 6, padding: "1px 8px",
                            fontSize: 11, color: C.slateM, fontWeight: 600
                          }}>{alert.dept}</span>
                        </div>
                        <div style={{ color: C.slate, fontSize: 14, fontWeight: 500 }}>{alert.message}</div>
                      </div>
                      <div style={{ fontSize: 12, color: C.slateL, flexShrink: 0 }}>{alert.time}</div>
                      <button style={{
                        background: "none", border: `1px solid ${C.border}`, borderRadius: 7,
                        padding: "5px 12px", fontSize: 12, color: C.slateM, cursor: "pointer", fontWeight: 500
                      }}>Review</button>
                    </div>
                  );
                })}
              </div>

              <Card>
                <SectionHeader title="Rules Engine" subtitle="Active threshold configurations" action="Add Rule" />
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    { rule: "Engagement Drop Alert", condition: "Score drops > 10pts within 14 days", status: "active" },
                    { rule: "Submission Rate Warning", condition: "Rate < 70% for 2+ consecutive weeks", status: "active" },
                    { rule: "Burnout Risk Flag", condition: "Workload index > 85 for 5+ employees in a dept", status: "active" },
                    { rule: "High Performer At-Risk", condition: "Score drop from >85 to <75 within 30 days", status: "paused" },
                  ].map((r, i) => (
                    <div key={i} style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      padding: "12px 14px", background: C.bg, borderRadius: 9, border: `1px solid ${C.border}`
                    }}>
                      <div>
                        <div style={{ fontWeight: 600, color: C.slate, fontSize: 13 }}>{r.rule}</div>
                        <div style={{ color: C.slateL, fontSize: 12, marginTop: 2 }}>{r.condition}</div>
                      </div>
                      <span style={{
                        fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 99, textTransform: "uppercase",
                        background: r.status === "active" ? "#D1FAE5" : C.border,
                        color: r.status === "active" ? C.green : C.slateM
                      }}>{r.status}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {/* ── PREDICTIVE ── */}
          {activeTab === "Predictive" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
                {predictiveInsights.map((p, i) => (
                  <Card key={i} style={{ padding: "18px 20px" }}>
                    <div style={{ fontSize: 12, color: C.slateM, fontWeight: 500, marginBottom: 8 }}>{p.label}</div>
                    <div style={{ fontSize: 28, fontWeight: 800, color: C.slate }}>{p.value}</div>
                    <div style={{
                      marginTop: 6, fontSize: 12, fontWeight: 600,
                      color: p.trend === "up" || p.trend === "down-good" ? C.green : C.red
                    }}>{p.delta}</div>
                  </Card>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <Card>
                  <SectionHeader title="90-Day Engagement Forecast" subtitle="ML-based projection with confidence band" />
                  <ResponsiveContainer width="100%" height={230}>
                    <AreaChart data={[
                      ...engagementTrend,
                      { month: "Jun", score: 86, forecast: 86 },
                      { month: "Jul", score: null, forecast: 87, upper: 90, lower: 84 },
                      { month: "Aug", score: null, forecast: 88, upper: 92, lower: 84 },
                    ]}>
                      <defs>
                        <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={C.blue} stopOpacity={0.1} />
                          <stop offset="95%" stopColor={C.blue} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                      <XAxis dataKey="month" tick={{ fontSize: 12, fill: C.slateL }} axisLine={false} tickLine={false} />
                      <YAxis domain={[60, 100]} tick={{ fontSize: 12, fill: C.slateL }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 8, fontSize: 13 }} />
                      <Area type="monotone" dataKey="score" name="Actual" stroke={C.blue} strokeWidth={2.5} fill="url(#fg)" dot={{ r: 3 }} connectNulls={false} />
                      <Line type="monotone" dataKey="forecast" name="Forecast" stroke={C.blue} strokeDasharray="6 4" strokeWidth={2} dot={false} connectNulls />
                    </AreaChart>
                  </ResponsiveContainer>
                </Card>

                <Card>
                  <SectionHeader title="AI-Generated Recommendations" subtitle="Based on current data patterns" />
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {[
                      { priority: "High", dept: "Sales", action: "Launch targeted burnout prevention workshop — 3 employees match burnout risk profile." },
                      { priority: "Medium", dept: "Finance", action: "Increase check-in frequency from bi-weekly to weekly for Q2 period." },
                      { priority: "Medium", dept: "Operations", action: "Review workload distribution — 8 employees exceeding 85 workload index." },
                      { priority: "Low", dept: "All Depts", action: "Schedule optional peer-connection sessions to boost team cohesion scores." },
                    ].map((r, i) => (
                      <div key={i} style={{
                        padding: "10px 14px", borderRadius: 9,
                        background: r.priority === "High" ? "#FEF2F2" : r.priority === "Medium" ? "#FFFBEB" : C.blueLight,
                        border: `1px solid ${r.priority === "High" ? "#FCA5A5" : r.priority === "Medium" ? "#FCD34D" : "#BFDBFE"}`
                      }}>
                        <div style={{ display: "flex", gap: 8, marginBottom: 4, alignItems: "center" }}>
                          <span style={{
                            fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em",
                            color: r.priority === "High" ? C.red : r.priority === "Medium" ? C.amber : C.blue
                          }}>{r.priority}</span>
                          <span style={{ fontSize: 11, color: C.slateM, fontWeight: 600 }}>{r.dept}</span>
                        </div>
                        <div style={{ fontSize: 13, color: C.slate, lineHeight: 1.4 }}>{r.action}</div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* ── REPORTS ── */}
          {activeTab === "Reports" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <Card>
                <SectionHeader title="Report Builder" subtitle="Configure and export custom reports" action="Schedule Report" />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 20 }}>
                  {[
                    { label: "Date Range", value: "Last 90 Days" },
                    { label: "Departments", value: "All Departments" },
                    { label: "Metrics", value: "Engagement, Wellbeing, Productivity" },
                  ].map((f, i) => (
                    <div key={i}>
                      <label style={{ fontSize: 12, color: C.slateM, fontWeight: 600, display: "block", marginBottom: 6 }}>{f.label}</label>
                      <div style={{
                        padding: "9px 14px", borderRadius: 8, border: `1px solid ${C.border}`,
                        background: C.bg, fontSize: 13, color: C.slate,
                        display: "flex", justifyContent: "space-between", cursor: "pointer"
                      }}>
                        <span>{f.value}</span>
                        <span style={{ color: C.slateL }}>▼</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                  {["Export PDF", "Export CSV", "Export Excel", "Share Link"].map((btn, i) => (
                    <button key={i} style={{
                      padding: "9px 18px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                      cursor: "pointer",
                      background: i === 0 ? C.blue : C.white,
                      color: i === 0 ? "#fff" : C.slateM,
                      border: `1px solid ${i === 0 ? C.blue : C.border}`
                    }}>{btn}</button>
                  ))}
                </div>
              </Card>

              <Card>
                <SectionHeader title="Saved Reports" subtitle="Previously generated reports" />
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                      {["Report Name", "Type", "Generated", "Generated By", ""].map((h, i) => (
                        <th key={i} style={{
                          textAlign: "left", padding: "8px 12px", fontSize: 12,
                          color: C.slateL, fontWeight: 600, letterSpacing: "0.03em"
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: "Q1 2026 Workforce Summary", type: "Quarterly", date: "Apr 1, 2026", by: "Admin" },
                      { name: "Sales Dept Deep Dive", type: "Department", date: "Apr 14, 2026", by: "HR Manager" },
                      { name: "Cohort Tenure Analysis", type: "Cohort", date: "Apr 28, 2026", by: "Admin" },
                      { name: "Burnout Risk Report", type: "Predictive", date: "May 2, 2026", by: "Admin" },
                    ].map((r, i) => (
                      <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }}>
                        <td style={{ padding: "12px 12px", fontSize: 13, fontWeight: 600, color: C.slate }}>{r.name}</td>
                        <td style={{ padding: "12px 12px" }}>
                          <span style={{
                            fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 99,
                            background: C.blueLight, color: C.blue
                          }}>{r.type}</span>
                        </td>
                        <td style={{ padding: "12px 12px", fontSize: 13, color: C.slateM }}>{r.date}</td>
                        <td style={{ padding: "12px 12px", fontSize: 13, color: C.slateM }}>{r.by}</td>
                        <td style={{ padding: "12px 12px" }}>
                          <button style={{
                            background: "none", border: `1px solid ${C.border}`, borderRadius: 7,
                            padding: "4px 12px", fontSize: 12, color: C.blue, cursor: "pointer", fontWeight: 600
                          }}>Download</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
