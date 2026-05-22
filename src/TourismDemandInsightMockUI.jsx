import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  Bell,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Download,
  FileText,
  Filter,
  Globe2,
  Home,
  Info,
  Layers3,
  LineChart as LineChartIcon,
  Map,
  MapPin,
  MessageSquareText,
  PieChart as PieChartIcon,
  Plane,
  RefreshCw,
  Search,
  Settings,
  Share2,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const pages = [
  { key: "dashboard", label: "ダッシュボード", icon: Home },
  { key: "forecast", label: "需要予測", icon: LineChartIcon },
  { key: "area", label: "エリア分析", icon: Map },
  { key: "drivers", label: "要因分析", icon: BarChart3 },
  { key: "multimodal", label: "マルチモーダル時系列分析", icon: TrendingUp },
  { key: "report", label: "レポート", icon: FileText },
  { key: "settings", label: "設定", icon: Settings },
];

const monthData = [
  { month: "2024年5月", visitors: 2280, forecast: 2200, actual: 2100, booking: 100, search: 100 },
  { month: "2024年6月", visitors: 2460, forecast: 2470, actual: 2310, booking: 108, search: 102 },
  { month: "2024年7月", visitors: 2730, forecast: 2780, actual: 2550, booking: 114, search: 104 },
  { month: "2024年8月", visitors: 2910, forecast: 3010, actual: 2760, booking: 124, search: 114 },
  { month: "2024年9月", visitors: 2800, forecast: 3080, actual: 2880, booking: 130, search: 119 },
  { month: "2024年10月", visitors: 2700, forecast: 2980, actual: 2810, booking: 126, search: 120 },
  { month: "2024年11月", visitors: 2680, forecast: 2890, actual: 2650, booking: 118, search: 110 },
  { month: "2024年12月", visitors: 2680, forecast: 2720, actual: 2520, booking: 112, search: 101 },
  { month: "2025年1月", visitors: 2550, forecast: 2790, actual: 2560, booking: 100, search: 92 },
  { month: "2025年2月", visitors: 2640, forecast: 2600, actual: 2410, booking: 88, search: 82 },
  { month: "2025年3月", visitors: 2680, forecast: 2700, actual: 2500, booking: 96, search: 86 },
  { month: "2025年4月", visitors: 2680, forecast: 2810, actual: 2610, booking: 112, search: 121 },
];

const futureData = [
  { month: "2025年6月", forecast: 2870, low: 2760, high: 2980 },
  { month: "2025年7月", forecast: 3120, low: 2980, high: 3260 },
  { month: "2025年8月", forecast: 3280, low: 3130, high: 3430 },
  { month: "2025年9月", forecast: 3080, low: 2940, high: 3220 },
  { month: "2025年10月", forecast: 2760, low: 2630, high: 2890 },
];

const reportData = [
  { month: "2024-07", actual: 190000, forecast: null },
  { month: "2024-08", actual: 214000, forecast: null },
  { month: "2024-09", actual: 220000, forecast: null },
  { month: "2024-10", actual: 211000, forecast: null },
  { month: "2024-11", actual: 235000, forecast: null },
  { month: "2024-12", actual: 213000, forecast: null },
  { month: "2025-01", actual: 219000, forecast: null },
  { month: "2025-02", actual: 217000, forecast: null },
  { month: "2025-03", actual: null, forecast: 245671 },
  { month: "2025-04", actual: null, forecast: 211579 },
  { month: "2025-05", actual: null, forecast: 242071 },
  { month: "2025-06", actual: null, forecast: 258340 },
  { month: "2025-07", actual: null, forecast: 268912 },
];

const areaRanking = [
  { area: "東京都", visitors: 3420, rate: "+5.4%", stay: "1.71日", occupancy: "76.2%" },
  { area: "大阪府", visitors: 3080, rate: "+7.2%", stay: "1.96日", occupancy: "74.8%" },
  { area: "沖縄県", visitors: 2680, rate: "+8.6%", stay: "2.24日", occupancy: "72.4%" },
  { area: "北海道", visitors: 2520, rate: "+6.9%", stay: "2.36日", occupancy: "69.5%" },
  { area: "福岡県", visitors: 2360, rate: "+8.1%", stay: "1.88日", occupancy: "71.0%" },
  { area: "京都府", visitors: 2110, rate: "+6.3%", stay: "2.08日", occupancy: "73.5%" },
  { area: "愛知県", visitors: 1980, rate: "+4.7%", stay: "1.69日", occupancy: "70.2%" },
  { area: "神奈川県", visitors: 1920, rate: "+5.1%", stay: "1.82日", occupancy: "68.9%" },
];

const driverBars = [
  { name: "航空便供給", value: 28.4 },
  { name: "イベント数", value: 15.2 },
  { name: "平均気温", value: 10.6 },
  { name: "宿泊予約数", value: 8.9 },
  { name: "検索関心度", value: 6.1 },
  { name: "降水量", value: -5.3 },
  { name: "燃油価格", value: -4.2 },
  { name: "物価指数", value: -2.1 },
];

const factorShare = [
  { name: "マクロ要因", value: 58 },
  { name: "ミクロ要因", value: 42 },
];

const topicData = [
  { name: "イベント・祭り", value: 24.6 },
  { name: "グルメ・飲食", value: 18.7 },
  { name: "観光スポット", value: 16.1 },
  { name: "宿泊・ホテル", value: 12.3 },
  { name: "交通・アクセス", value: 8.9 },
  { name: "ショッピング", value: 7.4 },
  { name: "自然・アクティビティ", value: 6.5 },
  { name: "その他", value: 5.5 },
];

const heatmapRows = ["来訪者数", "宿泊予約数", "平均滞在日数", "稼働率", "航空便供給", "検索関心度"];
const heatmapCols = ["来訪者数", "宿泊予約数", "平均滞在日数", "稼働率", "航空便供給", "検索関心度"];
const heatmapVals = [
  [1.0, 0.82, 0.58, 0.74, 0.71, 0.76],
  [0.82, 1.0, 0.61, 0.79, 0.68, 0.81],
  [0.58, 0.61, 1.0, 0.55, 0.36, 0.49],
  [0.74, 0.79, 0.55, 1.0, 0.63, 0.68],
  [0.71, 0.68, 0.36, 0.63, 1.0, 0.59],
  [0.76, 0.81, 0.49, 0.68, 0.59, 1.0],
];

const leadLag = [
  { lag: "-3", search: 0.18, event: 0.32, flight: 0.21 },
  { lag: "-2", search: 0.48, event: 0.56, flight: 0.42 },
  { lag: "-1", search: 0.67, event: 0.38, flight: 0.31 },
  { lag: "0", search: 0.92, event: 0.74, flight: 0.57 },
  { lag: "+1", search: 0.68, event: 0.42, flight: 0.34 },
  { lag: "+2", search: -0.21, event: 0.18, flight: 0.43 },
  { lag: "+3", search: -0.28, event: 0.11, flight: 0.36 },
];

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-end justify-center gap-1 rounded-xl bg-blue-50 p-2">
        <span className="h-4 w-1.5 rounded-full bg-blue-500" />
        <span className="h-6 w-1.5 rounded-full bg-blue-600" />
        <span className="h-8 w-1.5 rounded-full bg-blue-700" />
      </div>
      <div>
        <div className="text-2xl font-black tracking-tight text-slate-900">Tourism Demand Insight</div>
        <div className="text-sm font-semibold text-slate-500">観光需要予測プラットフォーム</div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="flex h-[72px] items-center justify-between border-b border-slate-200 bg-white px-5">
      <Logo />
      <div className="flex items-center gap-5 text-slate-800">
        <button className="rounded-lg border border-violet-300 bg-violet-50 px-3 py-2 text-sm font-black text-violet-700">専門版</button>
        <CircleHelp className="h-6 w-6" />
        <div className="relative">
          <Bell className="h-6 w-6" />
          <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-black text-white">5</span>
        </div>
        <div className="flex items-center gap-2 text-sm font-black">
          <Users className="h-5 w-5" />
          <span>デモユーザー</span>
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>
    </header>
  );
}

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="flex h-[calc(100vh-72px)] w-[300px] shrink-0 flex-col overflow-y-auto border-r border-slate-200 bg-white px-4 py-5">
      <nav className="space-y-2">
        {pages.map((item) => {
          const Icon = item.icon;
          const active = activePage === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setActivePage(item.key)}
              className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-[15px] font-bold transition ${
                active ? "bg-blue-50 text-blue-700 shadow-sm" : "text-slate-800 hover:bg-slate-50"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-lg font-black text-blue-700">プラン</div>
          <div className="rounded-lg bg-violet-600 px-3 py-1 text-sm font-bold text-white">専門版</div>
        </div>
        <div className="space-y-2 text-sm font-semibold text-slate-700">
          {["予測期間：最大5か月先", "対象エリア：全国各地", "データ更新：毎日", "多変量予測モデル＆要因分析", "API連携・カスタムレポート"].map((text) => (
            <div key={text} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-blue-600" />
              <span>{text}</span>
            </div>
          ))}
        </div>
        <button className="mt-5 flex w-full items-center justify-between text-sm font-black text-blue-700">
          <span>プランをアップグレードする</span>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-6 border-t border-slate-200 pt-5">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-sm font-semibold text-slate-500">最終データ更新</div>
            <div className="mt-2 text-lg font-bold text-slate-900">2025/05/20 08:30</div>
          </div>
          <button className="rounded-full p-2 text-slate-800 hover:bg-slate-50">
            <RefreshCw className="h-5 w-5" />
          </button>
        </div>
      </div>
    </aside>
  );
}

function PageShell({ children }) {
  return <main className="min-w-0 flex-1 overflow-y-auto bg-slate-50 p-5">{children}</main>;
}

function TopControls({ forecast = false, granularity = false }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-4">
      <div className="flex gap-2">
        <button className="flex h-12 w-[245px] items-center justify-center gap-3 rounded-xl bg-blue-700 text-base font-black text-white shadow-sm">
          <span className="rounded-sm bg-white px-2 py-0.5 text-sm">🇯🇵</span>
          国内観光
        </button>
        <button className="flex h-12 w-[200px] items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white text-base font-black text-slate-800 shadow-sm">
          <Globe2 className="h-5 w-5 text-blue-700" />
          インバウンド
        </button>
      </div>
      <div className="flex gap-3">
        <SelectPill icon={CalendarDays} label={forecast ? "予測対象月：2025年6月〜10月" : "対象期間：直近12か月"} />
        <SelectPill icon={MapPin} label="エリア：全国" />
        {granularity && <SelectPill icon={Layers3} label="粒度：都道府県" />}
        <button className="flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-black text-slate-800 shadow-sm">
          <Filter className="h-5 w-5 text-blue-700" />
          フィルター
        </button>
      </div>
    </div>
  );
}

function SelectPill({ icon: Icon, label }) {
  return (
    <button className="flex min-w-[178px] items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-black text-slate-800 shadow-sm">
      <span className="flex items-center gap-2">
        <Icon className="h-5 w-5 text-slate-700" />
        {label}
      </span>
      <ChevronDown className="h-4 w-4 text-slate-500" />
    </button>
  );
}

function InfoLabel({ children }) {
  return (
    <div className="flex items-center gap-2 text-base font-black text-slate-900">
      <span>{children}</span>
      <Info className="h-4 w-4 text-slate-400" />
    </div>
  );
}

function Card({ children, className = "" }) {
  return <section className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>{children}</section>;
}

function StatCard({ title, value, sub, icon: Icon, tone = "blue" }) {
  const toneClass = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-500",
    purple: "bg-violet-50 text-violet-600",
  }[tone];
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <InfoLabel>{title}</InfoLabel>
          <div className="mt-5 text-4xl font-black tracking-tight text-blue-700">{value}</div>
          <div className="mt-2 text-sm font-bold text-slate-500">{sub}</div>
        </div>
        <div className={`flex h-14 w-14 items-center justify-center rounded-full ${toneClass}`}>
          <Icon className="h-8 w-8" />
        </div>
      </div>
    </Card>
  );
}

function ChartCard({ title, children, className = "" }) {
  return (
    <Card className={className}>
      <InfoLabel>{title}</InfoLabel>
      <div className="mt-3 h-[260px]">{children}</div>
    </Card>
  );
}

function StandardLineChart({ data, lines, yDomain = [1000, 3500], yLabel = "" }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 16, right: 20, bottom: 10, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
        <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#475569", fontWeight: 600 }} interval={0} />
        <YAxis domain={yDomain} label={yLabel ? { value: yLabel, angle: -90, position: "insideLeft" } : undefined} tick={{ fontSize: 12, fill: "#475569", fontWeight: 600 }} />
        <Tooltip />
        <Legend verticalAlign="bottom" height={26} />
        {lines.map((line) => (
          <Line key={line.key} type="monotone" dataKey={line.key} name={line.name} stroke={line.color} strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} connectNulls />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

function DashboardPage() {
  return (
    <PageShell>
      <TopControls />
      <div className="grid grid-cols-4 gap-5">
        <StatCard title="来訪者数（直近12か月）" value="2,680 万人" sub="（2025年4月）" icon={Users} />
        <StatCard title="前月比" value="+8.6 %" sub="（2025年3月比）" icon={TrendingUp} tone="green" />
        <StatCard title="平均稼働率（宿泊施設）" value="72.4%" sub="前月比 +5.7 pt" icon={PieChartIcon} />
        <Card>
          <InfoLabel>需要警戒度</InfoLabel>
          <div className="mt-5 flex items-center gap-4">
            <AlertTriangle className="h-12 w-12 fill-orange-100 text-orange-500" />
            <div className="text-4xl font-black text-orange-500">注意</div>
          </div>
          <div className="mt-4 text-sm font-bold text-slate-600">警戒度レベル： 2 / 5</div>
        </Card>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-5">
        <ChartCard title="選択エリアの来訪者推移（直近12か月）">
          <StandardLineChart data={monthData} lines={[{ key: "visitors", name: "来訪者数（実績）", color: "#0B63F6" }]} />
        </ChartCard>
        <ChartCard title="過去予測と実績の比較（直近12か月）">
          <StandardLineChart data={monthData} lines={[{ key: "forecast", name: "予測", color: "#0B63F6" }, { key: "actual", name: "実績", color: "#16A34A" }]} />
        </ChartCard>
      </div>
      <div className="mt-5 grid grid-cols-[1.15fr_1fr_1.25fr] gap-5">
        <SummaryPanel />
        <MetricsPanel />
        <HighlightsPanel title="最近のハイライト" />
      </div>
    </PageShell>
  );
}

function SummaryPanel() {
  const summaries = [
    "2025年4月の来訪者数は2,680万人で、前月比 +8.6% と増加しました。",
    "平均稼働率（宿泊施設）は72.4%で、前月比 +5.7ポイント上昇しています。",
    "2024年12月をピークに緩やかな減少傾向が続いていましたが、直近は底打ちし、回復基調です。",
    "需要警戒度は「注意」レベル（2/5）です。通常のモニタリングを継続してください。",
  ];
  return (
    <Card>
      <InfoLabel>ダッシュボード概要</InfoLabel>
      <div className="mt-5 space-y-4 text-sm font-semibold leading-6 text-slate-700">
        {summaries.map((text) => (
          <div key={text} className="flex gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
            <span>{text}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function MetricsPanel() {
  const rows = [
    { icon: Building2, name: "宿泊予約数（直近月）", value: "1,742 千件", delta: "+9.3%" },
    { icon: Clock3, name: "平均滞在日数（直近月）", value: "2.24 日", delta: "+0.06 日" },
    { icon: CalendarDays, name: "人気時期（来訪ピーク）", value: "2024年12月", delta: "—" },
    { icon: Search, name: "検索関心度（直近月）", value: "78.6", delta: "+6.4%" },
  ];
  return (
    <Card>
      <InfoLabel>主要指標（直近月：2025年4月）</InfoLabel>
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
        <div className="grid grid-cols-[1fr_130px_100px] bg-slate-50 px-4 py-3 text-xs font-black text-slate-600"><div>指標</div><div className="text-center">値</div><div className="text-center">前月比</div></div>
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <div key={row.name} className="grid grid-cols-[1fr_130px_100px] items-center border-t border-slate-200 px-4 py-3 text-sm font-bold text-slate-800">
              <div className="flex items-center gap-3"><Icon className="h-5 w-5 text-blue-700" />{row.name}</div>
              <div className="text-center">{row.value}</div>
              <div className="text-center font-black text-emerald-600">{row.delta}</div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function HighlightsPanel({ title = "分析インサイト" }) {
  const items = [
    ["2025/05/19", "大型連休後の行動制限緩和により、観光需要が回復傾向。"],
    ["2025/05/16", "春のイベント開催が各地で増加。"],
    ["2025/05/14", "航空便の増便により、アクセス利便性が向上。"],
    ["2025/05/12", "宿泊施設の平均稼働率が前月比で上昇。"],
  ];
  return (
    <Card>
      <InfoLabel>{title}</InfoLabel>
      <div className="mt-5 space-y-5 text-sm font-semibold text-slate-700">
        {items.map(([date, text]) => (
          <div key={date} className="flex items-start gap-3">
            <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-600" />
            <div className="grid grid-cols-[90px_1fr] gap-3"><span className="font-bold text-slate-600">{date}</span><span>{text}</span></div>
          </div>
        ))}
      </div>
      <button className="mt-6 flex w-full items-center justify-end gap-2 text-sm font-black text-blue-700">レポートを表示<ChevronRight className="h-5 w-5" /></button>
    </Card>
  );
}

function ForecastPage() {
  return (
    <PageShell>
      <TopControls forecast />
      <div className="grid grid-cols-4 gap-5">
        <StatCard title="来月予測来訪者数" value="2,870 千人" sub="（2025年6月）" icon={Users} />
        <StatCard title="前月比" value="+8.6 %" sub="（2025年5月比）" icon={TrendingUp} tone="green" />
        <StatCard title="5か月累計予測来訪者数" value="14,625 千人" sub="（2025年6月〜10月）" icon={BarChart3} />
        <Card>
          <InfoLabel>需要警戒度</InfoLabel>
          <div className="mt-5 flex items-center gap-4"><AlertTriangle className="h-12 w-12 fill-orange-100 text-orange-500" /><div className="text-4xl font-black text-orange-500">注意</div></div>
          <div className="mt-4 text-sm font-bold text-slate-600">警戒度レベル： 2 / 5</div>
        </Card>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-5">
        <ChartCard title="将来需要予測（1〜5か月先）">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={futureData} margin={{ top: 16, right: 20, bottom: 10, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#475569", fontWeight: 600 }} />
              <YAxis domain={[1000, 4000]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="forecast" name="予測来訪者数" stroke="#0B63F6" strokeWidth={3} dot={{ r: 5 }} />
              <Line type="monotone" dataKey="low" name="信頼区間 下限" stroke="#BFDBFE" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="high" name="信頼区間 上限" stroke="#BFDBFE" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="過去予測と実績の比較">
          <StandardLineChart data={monthData.slice(6)} lines={[{ key: "forecast", name: "予測", color: "#0B63F6" }, { key: "actual", name: "実績", color: "#16A34A" }]} />
        </ChartCard>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-5">
        <Card>
          <InfoLabel>予測理由サマリー</InfoLabel>
          <div className="mt-4 space-y-4">
            <ReasonBox title="マクロ要因" tone="blue" points={["国内旅行需要は回復基調にあり、6月も来訪者数を下支えする見込みです。", "航空便の供給増により、主要都市からのアクセス利便性が高まっています。", "平均気温の上昇と初夏シーズン需要が、観光需要を押し上げる要因です。"]} />
            <ReasonBox title="ミクロ要因" tone="green" points={["各地のイベント開催により、週末を中心に集客増が見込まれます。", "沖縄・大阪・福岡など人気エリアの宿泊予約が堅調です。", "観光地周辺の話題性向上により、検索関心度が上昇しています。"]} />
          </div>
        </Card>
        <Card>
          <InfoLabel>月別予測一覧</InfoLabel>
          <SimpleTable headers={["月", "予測来訪者数", "前月比", "信頼区間"]} rows={[
            ["2025年6月", "2,870 千人", "+8.6%", "2,760–2,980"],
            ["2025年7月", "3,120 千人", "+8.7%", "2,980–3,260"],
            ["2025年8月", "3,280 千人", "+5.1%", "3,130–3,430"],
            ["2025年9月", "3,080 千人", "-6.1%", "2,940–3,220"],
            ["2025年10月", "2,760 千人", "-10.4%", "2,630–2,890"],
          ]} />
        </Card>
      </div>
      <div className="mt-5 text-sm font-semibold text-slate-500">※ 予測値は公開データ・過去実績・テキスト要因をもとに算出しています。</div>
    </PageShell>
  );
}

function ReasonBox({ title, points, tone }) {
  const toneClass = tone === "green" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-blue-200 bg-blue-50 text-blue-700";
  return (
    <div className={`rounded-xl border p-4 ${toneClass}`}>
      <div className="mb-2 text-lg font-black">{title}</div>
      <ul className="ml-5 list-disc space-y-1 text-sm font-semibold text-slate-700">
        {points.map((p) => <li key={p}>{p}</li>)}
      </ul>
    </div>
  );
}

function AreaPage() {
  return (
    <PageShell>
      <TopControls granularity />
      <div className="grid grid-cols-4 gap-5">
        <StatCard title="選択エリア来訪者数" value="2,680 千人" sub="（沖縄県 / 2025年4月）" icon={Users} />
        <StatCard title="全国順位" value="3 位" sub="来訪者数ベース" icon={BarChart3} />
        <StatCard title="前年同月比" value="+8.6 %" sub="（2024年4月比）" icon={TrendingUp} tone="green" />
        <StatCard title="平均滞在日数" value="2.24 日" sub="（沖縄県 / 直近月）" icon={CalendarDays} />
      </div>
      <div className="mt-5 grid grid-cols-[1fr_1fr] gap-5">
        <Card>
          <InfoLabel>地域別需要ヒートマップ（直近月：2025年4月）</InfoLabel>
          <div className="mt-5 flex h-[300px] items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-white">
            <div className="relative h-[250px] w-[520px]">
              {areaRanking.map((a, i) => (
                <div key={a.area} className="absolute rounded-full bg-blue-600/80 shadow-sm" style={{ width: 26 + (8 - i) * 5, height: 26 + (8 - i) * 5, left: `${12 + (i * 11) % 70}%`, top: `${18 + (i * 17) % 58}%` }} />
              ))}
              <div className="absolute left-[36%] top-[22%] text-7xl font-black text-blue-100">日本地図</div>
              <div className="absolute bottom-1 left-20 flex items-center gap-3 text-sm font-bold text-slate-500"><span>低</span><span className="h-3 w-48 rounded-full bg-gradient-to-r from-blue-100 to-blue-700" /><span>高</span></div>
            </div>
          </div>
        </Card>
        <Card>
          <InfoLabel>都道府県別来訪者数ランキング</InfoLabel>
          <div className="mt-4 space-y-3">
            {areaRanking.map((row, idx) => (
              <div key={row.area} className="grid grid-cols-[34px_90px_1fr_70px] items-center gap-2 text-sm font-bold text-slate-700">
                <div className={`flex h-6 w-6 items-center justify-center rounded-full ${idx < 3 ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"}`}>{idx + 1}</div>
                <div>{row.area}</div>
                <div className="h-3 rounded-full bg-blue-100"><div className="h-3 rounded-full bg-blue-600" style={{ width: `${Math.max(36, (row.visitors / 3420) * 100)}%` }} /></div>
                <div className="text-right">{row.visitors.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-5">
        <ChartCard title="選択エリアの来訪者推移">
          <StandardLineChart data={monthData} lines={[{ key: "visitors", name: "来訪者数（実績）", color: "#0B63F6" }]} />
        </ChartCard>
        <Card>
          <InfoLabel>エリア比較テーブル</InfoLabel>
          <SimpleTable headers={["エリア", "来訪者数", "前年同月比", "平均滞在日数", "稼働率"]} rows={areaRanking.slice(0, 5).map((r) => [r.area, `${r.visitors.toLocaleString()} 千人`, r.rate, r.stay, r.occupancy])} />
        </Card>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-5">
        <Card><InfoLabel>エリア概要</InfoLabel><BulletList items={["春の観光シーズンにより来訪者数は高水準で推移しています。", "航空便と宿泊供給が安定しており、回復基調が継続しています。", "平均滞在日数は全国平均を上回り、滞在型需要が強い傾向です。", "国内観光・インバウンド双方で比較的高い成長が見られます。"]} /></Card>
        <HighlightsPanel title="注目エリアハイライト" />
      </div>
    </PageShell>
  );
}

function DriversPage() {
  return (
    <PageShell>
      <TopControls granularity />
      <div className="grid grid-cols-4 gap-5">
        <StatCard title="需要押上要因数" value="12 件" sub="主要ポジティブ要因" icon={TrendingUp} />
        <StatCard title="需要押下要因数" value="4 件" sub="主要ネガティブ要因" icon={TrendingDown} tone="orange" />
        <StatCard title="最大寄与要因" value="航空便供給" sub="需要への寄与 +28.4%" icon={Plane} tone="green" />
        <StatCard title="説明一致度" value="87 %" sub="実績との整合性" icon={CheckCircle2} />
      </div>
      <div className="mt-5 grid grid-cols-[1fr_1fr] gap-5">
        <ChartCard title="主要要因の寄与度">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={driverBars} layout="vertical" margin={{ left: 80, right: 20, top: 10, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" domain={[-20, 40]} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fontWeight: 700 }} />
              <Tooltip />
              <Bar dataKey="value" name="需要への寄与">
                {driverBars.map((entry) => <Cell key={entry.name} fill={entry.value >= 0 ? "#0B63F6" : "#F97316"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <Card>
          <InfoLabel>マクロ要因 / ミクロ要因の構成</InfoLabel>
          <div className="mt-4 grid grid-cols-[230px_1fr] gap-5">
            <div className="h-[250px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={factorShare} dataKey="value" innerRadius={55} outerRadius={95} label>{factorShare.map((_, i) => <Cell key={i} fill={i === 0 ? "#0B63F6" : "#22C55E"} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
            <div className="grid grid-cols-2 gap-4">
              <DriverGroup title="マクロ要因（58%）" tone="blue" items={["航空便供給", "平均気温", "物価", "燃油価格"]} />
              <DriverGroup title="ミクロ要因（42%）" tone="green" items={["地域イベント", "宿泊予約", "観光地話題", "検索関心度"]} />
            </div>
          </div>
        </Card>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-5">
        <ChartCard title="要因別時系列影響">
          <StandardLineChart data={monthData.map((d, i) => ({ ...d, flight: 18 + Math.sin(i) * 6, event: 10 + Math.cos(i / 2) * 4, hotel: 5 + (i % 4) * 1.2, searchV: 2 + Math.sin(i / 1.4) * 3 }))} yDomain={[-10, 30]} lines={[{ key: "flight", name: "航空便供給", color: "#0B63F6" }, { key: "event", name: "イベント数", color: "#16A34A" }, { key: "hotel", name: "宿泊予約数", color: "#7C3AED" }, { key: "searchV", name: "検索関心度", color: "#F97316" }]} />
        </ChartCard>
        <Card>
          <InfoLabel>注目要因</InfoLabel>
          <SimpleTable headers={["要因", "比較", "変化"]} rows={[["航空便供給（国内線）", "前月比", "+6.2%"], ["平均気温（6月）", "前年比", "+1.2℃"], ["宿泊予約数（直近月）", "前月比", "+9.8%"], ["イベント数（全国）", "前月比", "+12.4%"], ["降水量予測（西日本）", "前年比", "+8.5%"]]} />
        </Card>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-5">
        <Card><InfoLabel>要因分析サマリー</InfoLabel><div className="mt-4 grid grid-cols-2 gap-4"><ReasonBox title="マクロ要因" tone="blue" points={["航空便の供給拡大が需要回復の最大要因です。", "気温上昇と物価安定が旅行需要を下支えしています。", "燃油価格の低下が航空需要の増加に寄与しています。"]} /><ReasonBox title="ミクロ要因" tone="green" points={["イベント増加が地域の来訪意向を大きく押し上げています。", "宿泊予約数の増加が実需の拡大に連動しています。", "検索関心度の高まりが潜在需要の顕在化に寄与しています。"]} /></div></Card>
        <HighlightsPanel title="要因インサイト" />
      </div>
    </PageShell>
  );
}

function DriverGroup({ title, items, tone }) {
  const boxClass = tone === "green" ? "bg-emerald-50 border-emerald-100 text-emerald-700" : "bg-blue-50 border-blue-100 text-blue-700";
  return <div className={`rounded-xl border p-4 ${boxClass}`}><div className="mb-3 text-center text-base font-black">{title}</div><div className="space-y-3 text-sm font-bold text-slate-700">{items.map((it) => <div key={it} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" />{it}</div>)}</div></div>;
}

function MultimodalPage() {
  const stacked = monthData.map((d, i) => ({ month: d.month, sns: 24 + (i % 3), news: 22, search: 18 + (i % 4), review: 16, other: 20 - (i % 3) }));
  return (
    <PageShell>
      <TopControls granularity />
      <div className="grid grid-cols-4 gap-5">
        <StatCard title="数値系列数" value="18" sub="使用中の主要系列" icon={LineChartIcon} />
        <StatCard title="テキスト系列数" value="12" sub="話題・メタデータ系列" icon={MessageSquareText} />
        <StatCard title="マルチモーダル同期度" value="82 %" sub="系列間の整合性" icon={Share2} tone="green" />
        <StatCard title="主要周期" value="12か月" sub="季節性ピーク" icon={CalendarDays} />
      </div>
      <div className="mt-5 grid grid-cols-[1.1fr_0.9fr] gap-5">
        <ChartCard title="マルチモーダル時系列推移">
          <StandardLineChart data={monthData} yDomain={[60, 150]} lines={[{ key: "visitors", name: "来訪者数（正規化）", color: "#0B63F6" }, { key: "booking", name: "宿泊予約数（正規化）", color: "#16A34A" }, { key: "search", name: "検索関心度（正規化）", color: "#7C3AED" }]} />
        </ChartCard>
        <Card>
          <InfoLabel>時系列分解</InfoLabel>
          <MiniTrend title="トレンド" values={[75, 84, 90, 96, 101, 96, 88, 92, 87, 80, 86, 105]} />
          <MiniTrend title="季節性" values={[0, -8, 5, 18, -5, -15, 6, 20, -7, -11, 4, 17]} small />
          <MiniTrend title="残差" values={[5, -3, 8, -7, 2, 4, -9, 12, -4, 8, -6, 3]} small />
        </Card>
      </div>
      <div className="mt-5 grid grid-cols-[0.95fr_0.85fr_1.1fr] gap-5">
        <Card><InfoLabel>数値系列の相関ヒートマップ</InfoLabel><Heatmap /></Card>
        <ChartCard title="話題カテゴリ分布（直近30日）">
          <ResponsiveContainer width="100%" height="100%"><BarChart data={topicData} layout="vertical" margin={{ left: 92, right: 18 }}><XAxis type="number" domain={[0, 30]} /><YAxis dataKey="name" type="category" tick={{ fontSize: 11, fontWeight: 700 }} /><Tooltip /><Bar dataKey="value" fill="#0B63F6" radius={[0, 6, 6, 0]} /></BarChart></ResponsiveContainer>
        </ChartCard>
        <ChartCard title="情報ソース推移（直近12か月）">
          <ResponsiveContainer width="100%" height="100%"><BarChart data={stacked}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="month" tick={{ fontSize: 10 }} interval={0} /><YAxis /><Tooltip /><Legend /><Bar dataKey="sns" name="SNS" stackId="a" fill="#0B63F6" /><Bar dataKey="news" name="ニュース・メディア" stackId="a" fill="#22C55E" /><Bar dataKey="search" name="検索・トレンド" stackId="a" fill="#7C3AED" /><Bar dataKey="review" name="口コミ・レビュー" stackId="a" fill="#F97316" /><Bar dataKey="other" name="その他" stackId="a" fill="#CBD5E1" /></BarChart></ResponsiveContainer>
        </ChartCard>
      </div>
      <div className="mt-5 grid grid-cols-[1fr_0.8fr] gap-5">
        <ChartCard title="リード・ラグ分析">
          <ResponsiveContainer width="100%" height="100%"><BarChart data={leadLag}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="lag" /><YAxis domain={[-1, 1]} /><Tooltip /><Legend /><Bar dataKey="search" name="検索関心度 ↔ 来訪者数" fill="#0B63F6" /><Bar dataKey="event" name="イベント話題 ↔ 宿泊予約数" fill="#16A34A" /><Bar dataKey="flight" name="航空便供給 ↔ 来訪者数" fill="#7C3AED" /></BarChart></ResponsiveContainer>
        </ChartCard>
        <HighlightsPanel title="分析インサイト" />
      </div>
    </PageShell>
  );
}

function MiniTrend({ title, values, small = false }) {
  const data = values.map((v, i) => ({ x: i, y: v }));
  return <div className="mt-4 rounded-xl border border-slate-200 p-3"><div className="text-sm font-black text-slate-700">{title}</div><div className={small ? "h-[55px]" : "h-[80px]"}><ResponsiveContainer width="100%" height="100%"><LineChart data={data}><Line type="monotone" dataKey="y" stroke="#0B63F6" strokeWidth={2} dot={false} /><YAxis hide domain={["dataMin - 10", "dataMax + 10"]} /><XAxis hide dataKey="x" /><Tooltip /></LineChart></ResponsiveContainer></div></div>;
}

function Heatmap() {
  return <div className="mt-4 overflow-x-auto"><div className="grid min-w-[560px] grid-cols-[110px_repeat(6,1fr)] text-xs font-bold"><div />{heatmapCols.map((c) => <div key={c} className="border border-slate-200 bg-slate-50 p-2 text-center">{c}</div>)}{heatmapRows.map((r, i) => <React.Fragment key={r}><div className="border border-slate-200 bg-slate-50 p-2">{r}</div>{heatmapVals[i].map((v, j) => <div key={`${i}-${j}`} className="border border-white p-2 text-center text-white" style={{ backgroundColor: `rgba(11,99,246,${0.18 + v * 0.72})` }}>{v.toFixed(2)}</div>)}</React.Fragment>)}</div><div className="mt-3 h-2 rounded-full bg-gradient-to-r from-red-300 via-white to-blue-700" /></div>;
}

function ReportPage() {
  return (
    <PageShell>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-black text-slate-900">レポート</h1>
        <div className="flex gap-3"><SelectPill icon={MapPin} label="エリア：鎌倉市" /><SelectPill icon={CalendarDays} label="2025/03 〜 2025/07（5ヶ月）" /><button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-black"><Download className="h-5 w-5" />PDF出力</button><button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-black">共有<Share2 className="h-5 w-5" /></button></div>
      </div>
      <div className="mb-4 text-xl font-black text-slate-900">MMMA_NLinear ｜ 鎌倉 ｜ 2025-03</div>
      <div className="grid grid-cols-[0.35fr_0.65fr] gap-5">
        <div className="space-y-5">
          <Card><div className="text-lg font-black">Summary</div><p className="mt-3 text-sm font-semibold leading-7 text-slate-700">鎌倉における2025年3月から7月までの観光予測は、全体的に変動しながらも緩やかな増加傾向を示しています。この期間、予測値は2025年3月に245,671を起点に、4月に211,579へ減少した後、5月以降に回復します。</p><div className="mt-4 text-lg font-black">Trend Summary</div><p className="mt-3 text-sm font-semibold leading-7 text-slate-700">3月から4月にかけて減少が見られる一方で、5月以降はイベント効果や観光需要の回復が顕著になると考えられます。</p></Card>
        </div>
        <ChartCard title="観光来訪数の実績と予測推移" className="min-h-[360px]">
          <StandardLineChart data={reportData} yDomain={[0, 320000]} lines={[{ key: "actual", name: "実績値", color: "#6B7280" }, { key: "forecast", name: "予測値", color: "#0B63F6" }]} />
        </ChartCard>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-5">
        <DriverCard title="Macro Drivers（上位要因）" pos={["2025-02｜mean_shap=25,299.85：国内旅行需要増加や宿泊料金上昇の話題が5月の予測を強く押し上げ。", "2024-11｜mean_shap=819.46：国内旅行市場の回復傾向がポジティブに影響。"]} neg={["2025-01｜mean_shap=-1,029.72：物価上昇・宿泊料金の高騰が予測を下げる方向に作用。", "2024-09｜mean_shap=-913.73：物価上昇による予算圧迫が押下要因。"]} />
        <DriverCard title="Micro Drivers（上位要因）" pos={["2024-11｜mean_shap=15,522.26：江ノ島の秋祭りの賑わいが予測を押し上げ。", "2024-10｜mean_shap=1,220.55：湘南小旅行コースの魅力が来訪意欲を刺激。"]} neg={["2025-02｜mean_shap=-1,040.05：冬のライトアップイベントの混雑懸念が押下方向。", "2024-12｜mean_shap=-893.78：キャンペーン効果の反動が一部影響。"]} />
      </div>
      <div className="mt-5 grid grid-cols-3 gap-5">
        <Card><InfoLabel>Stable Drivers（安定的に影響する要因）</InfoLabel><SimpleTable headers={["要因", "種別", "期間", "mean_abs_shap"]} rows={[["江ノ島の秋祭り", "micro", "2024-11", "15,522.26"], ["湘南小旅行コース", "micro", "2024-10", "1,220.55"]]} /></Card>
        <Card><InfoLabel>Changing Drivers（影響が変化する要因）</InfoLabel><SimpleTable headers={["要因", "種別", "主な影響パターン"]} rows={[["宿泊料金上昇", "macro", "初期は抑制、後半は回復"], ["冬のライトアップ", "micro", "プラスから反動へ変化"]]} /></Card>
        <Card><InfoLabel>Macro / Micro Interplay（相互作用の考察）</InfoLabel><p className="mt-4 text-sm font-semibold leading-7 text-slate-700">マクロ要因とミクロ要因が相互に作用し、鎌倉の観光予測の変動を形成しています。特に5月以降は、イベント効果が抑制要因を上回る見込みです。</p></Card>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-5"><Card><InfoLabel>Risks / Uncertainties（リスク・不確実性）</InfoLabel><BulletList items={["宿泊料金や物価高の影響には不確実性があります。", "天候やイベント開催状況の外部要因が需要変動を大きくする可能性があります。", "突発的な経済・社会変化や政策変更が予測に影響を与えるリスクがあります。"]} /></Card><Card><InfoLabel>備考</InfoLabel><p className="mt-4 text-sm font-semibold text-slate-700">本レポートはMMMA_NLinearモデルによる予測と要因分析に基づくものです。実際の来訪数は今後の状況により変動する可能性があります。</p><div className="mt-12 text-right text-sm font-semibold text-slate-500">作成日：2025-05-15 10:30</div></Card></div>
    </PageShell>
  );
}

function DriverCard({ title, pos, neg }) {
  return <Card><InfoLabel>{title}</InfoLabel><div className="mt-4 grid grid-cols-2 gap-4"><div className="rounded-xl border border-blue-200 bg-blue-50 p-4"><div className="mb-3 font-black text-blue-700">ポジティブ要因</div><ol className="list-decimal space-y-3 pl-5 text-sm font-semibold leading-6 text-slate-800">{pos.map((p) => <li key={p}>{p}</li>)}</ol></div><div className="rounded-xl border border-red-200 bg-red-50 p-4"><div className="mb-3 font-black text-red-600">ネガティブ要因</div><ol className="list-decimal space-y-3 pl-5 text-sm font-semibold leading-6 text-slate-800">{neg.map((p) => <li key={p}>{p}</li>)}</ol></div></div></Card>;
}

function SimpleTable({ headers, rows }) {
  return <div className="mt-4 overflow-hidden rounded-xl border border-slate-200"><div className="grid bg-slate-50 text-xs font-black text-slate-600" style={{ gridTemplateColumns: `repeat(${headers.length}, minmax(0, 1fr))` }}>{headers.map((h) => <div key={h} className="border-r border-slate-200 p-3 last:border-r-0">{h}</div>)}</div>{rows.map((row, i) => <div key={i} className="grid border-t border-slate-200 text-sm font-bold text-slate-800" style={{ gridTemplateColumns: `repeat(${headers.length}, minmax(0, 1fr))` }}>{row.map((c, j) => <div key={`${i}-${j}`} className={`border-r border-slate-200 p-3 last:border-r-0 ${String(c).startsWith("+") ? "text-emerald-600" : String(c).startsWith("-") ? "text-red-500" : ""}`}>{c}</div>)}</div>)}</div>;
}

function BulletList({ items }) {
  return <ul className="mt-4 space-y-3 text-sm font-semibold leading-6 text-slate-700">{items.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600" />{item}</li>)}</ul>;
}

function SettingsPage() {
  return <PageShell><Card><InfoLabel>設定</InfoLabel><div className="mt-4 text-sm font-semibold text-slate-600">この mock では、左メニューから6つの主要画面を切り替えられます。左側には「インバウンド分析」を入れていません。</div></Card></PageShell>;
}

const pageComponents = {
  dashboard: DashboardPage,
  forecast: ForecastPage,
  area: AreaPage,
  drivers: DriversPage,
  multimodal: MultimodalPage,
  report: ReportPage,
  settings: SettingsPage,
};

export default function TourismDemandInsightMockUI() {
  const [activePage, setActivePage] = useState("dashboard");
  const ActivePage = useMemo(() => pageComponents[activePage] ?? DashboardPage, [activePage]);

  return (
    <div className="h-screen bg-slate-50 font-sans text-slate-900">
      <Header />
      <div className="flex h-[calc(100vh-72px)]">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <ActivePage />
      </div>
    </div>
  );
}
