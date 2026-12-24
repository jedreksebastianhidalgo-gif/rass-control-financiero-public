import { useMemo, useState } from 'react'
import {
  LayoutDashboard, ReceiptText, Truck, Users, WalletCards, ChartNoAxesCombined,
  Settings, Search, Bell, Plus, ChevronDown, ArrowUpRight, ArrowDownRight,
  Fuel, Wrench, MapPin, Coffee, MoreHorizontal, Menu, X, Upload,
  CalendarDays, CheckCircle2, Clock3, AlertTriangle, Download
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'
import './index.css'

const expensesSeed = [
  { id: 'G-2841', date: '24 Dic 2026', category: 'Gasolina', concept: 'Combustible Magna 38L', unit: 'RASS-01', person: 'Carlos Mendoza', amount: 950, status: 'Aprobado', color: '#b8efcf' },
  { id: 'C-1092', date: '24 Dic 2026', category: 'Casetas', concept: 'Peaje Kantunil - Valladolid', unit: 'RASS-01', person: 'Carlos Mendoza', amount: 640, status: 'Aprobado', color: '#ddd6fe' },
  { id: 'G-2838', date: '23 Dic 2026', category: 'Gasolina', concept: 'Combustible Magna', unit: 'RASS-02', person: 'Jorge Luis Canul', amount: 600, status: 'Aprobado', color: '#b8efcf' },
  { id: 'V-0921', date: '23 Dic 2026', category: 'Viáticos', concept: 'Alimentación ruta Campeche', unit: 'RASS-02', person: 'Jorge Luis Canul', amount: 150, status: 'Pendiente', color: '#fde68a' },
  { id: 'M-7741', date: '24 Dic 2026', category: 'Mantenimiento', concept: 'Cambio de aceite y filtro', unit: 'RASS-03', person: 'Miguel Ángel Torres', amount: 1450, status: 'Pendiente', color: '#fecaca' },
]

const trendData = [
  { name: 'Ene', total: 45 }, { name: 'Feb', total: 52 }, { name: 'Mar', total: 48 },
  { name: 'Abr', total: 61 }, { name: 'May', total: 58 }, { name: 'Jun', total: 67 },
  { name: 'Jul', total: 63 }, { name: 'Ago', total: 74 }, { name: 'Sep', total: 69 },
  { name: 'Oct', total: 78 }, { name: 'Nov', total: 72 }, { name: 'Dic', total: 88 },
]

const categoryData = [
  { name: 'Combustible', value: 38, color: '#101510' },
  { name: 'Viáticos', value: 24, color: '#72b98a' },
  { name: 'Casetas', value: 18, color: '#cadbcf' },
  { name: 'Mantenimiento', value: 12, color: '#e2a84b' },
  { name: 'Otros', value: 8, color: '#dedfd8' },
]

const money = (value) => new Intl.NumberFormat('es-MX', {
  style: 'currency', currency: 'MXN', maximumFractionDigits: 0
}).format(value)

function App() {
  const [active, setActive] = useState('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [expenses, setExpenses] = useState(expensesSeed)
  const [search, setSearch] = useState('')
  const [period, setPeriod] = useState('Este mes')
  const [toast, setToast] = useState('')

  const nav = [
    { label: 'Dashboard', icon: LayoutDashboard },
    { label: 'Movimientos', icon: ReceiptText, badge: '128' },
    { label: 'Comprobantes', icon: Upload },
    { label: 'Unidades', icon: Truck },
    { label: 'Operadores', icon: Users },
    { label: 'Anticipos', icon: WalletCards },
    { label: 'Reportes', icon: ChartNoAxesCombined },
  ]

  const filtered = useMemo(() => expenses.filter((item) =>
    `${item.id} ${item.category} ${item.concept} ${item.unit} ${item.person}`
      .toLowerCase().includes(search.toLowerCase())
  ), [expenses, search])

  const total = expenses.reduce((sum, item) => sum + item.amount, 0)

  const showToast = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }

  const addMovement = () => {
    const item = {
      id: `G-${2842 + expenses.length}`, date: '24 Dic 2026', category: 'Viáticos',
      concept: 'Nuevo gasto operativo', unit: 'RASS-03', person: 'Miguel Ángel Torres',
      amount: 320, status: 'Pendiente', color: '#fde68a'
    }
    setExpenses((current) => [item, ...current])
    showToast('Movimiento agregado')
  }

  return (
    <div className="app-shell">
      {sidebarOpen && <button className="sidebar-backdrop" aria-label="Cerrar menú" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">R</div>
          <div>
            <strong>RASS</strong>
            <span>CONTROL FINANCIERO</span>
          </div>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}><X size={18} /></button>
        </div>

        <nav className="main-nav" aria-label="Navegación principal">
          <p className="nav-label">MENÚ PRINCIPAL</p>
          {nav.map(({ label, icon: Icon, badge }) => (
            <button key={label} className={`nav-item ${active === label ? 'active' : ''}`} onClick={() => { setActive(label); setSidebarOpen(false) }}>
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              {badge && <em>{badge}</em>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className={`nav-item ${active === 'Configuración' ? 'active' : ''}`} onClick={() => setActive('Configuración')}>
            <Settings size={18} />
            <span>Configuración</span>
          </button>
          <div className="profile">
            <div className="avatar">JD</div>
            <div>
              <strong>J. Díaz</strong>
              <span>Administrador</span>
            </div>
            <MoreHorizontal size={18} />
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="menu-button" onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
          <div className="search-box">
            <Search size={17} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar movimiento, unidad o operador..." />
            <kbd>⌘ K</kbd>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Notificaciones"><Bell size={19} /><i /></button>
            <button className="add-button" onClick={addMovement}><Plus size={18} /> Nuevo movimiento</button>
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">VISTA GENERAL</p>
              <h1>{active}</h1>
            </div>
            <div className="heading-actions">
              <button className="period-button" onClick={() => setPeriod(period === 'Este mes' ? 'Todo el año' : 'Este mes')}>
                <CalendarDays size={16} /> {period} <ChevronDown size={15} />
              </button>
              <button className="export-button" onClick={() => showToast('Reporte listo para exportar')}><Download size={16} /> Exportar</button>
            </div>
          </div>

          <section className="kpi-grid">
            <article className="kpi-card dark">
              <div className="kpi-top"><span>Gasto total</span><ChartNoAxesCombined size={18} /></div>
              <strong>{money(total)}</strong>
              <p><b><ArrowUpRight size={14} /> 8.4%</b> vs. mes anterior</p>
            </article>
            <article className="kpi-card">
              <div className="kpi-top"><span>Dinero entregado</span><WalletCards size={18} /></div>
              <strong>$8,500</strong>
              <p><b className="green"><ArrowDownRight size={14} /> 2.1%</b> vs. mes anterior</p>
            </article>
            <article className="kpi-card">
              <div className="kpi-top"><span>Comprobado</span><CheckCircle2 size={18} /></div>
              <strong>$5,940</strong>
              <p><b className="green">69.8%</b> del total entregado</p>
            </article>
            <article className="kpi-card">
              <div className="kpi-top"><span>Pendiente</span><Clock3 size={18} /></div>
              <strong>$2,560</strong>
              <p><b className="amber">12</b> comprobantes por revisar</p>
            </article>
          </section>

          <section className="analytics-grid">
            <article className="panel cash-flow">
              <div className="panel-heading">
                <div><p>Evolución mensual</p><h2>Flujo de gastos</h2></div>
                <button>MXN <ChevronDown size={14} /></button>
              </div>
              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="greenFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#68a77d" stopOpacity={0.28} />
                        <stop offset="100%" stopColor="#68a77d" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9ebe6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#8a8d85', fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8a8d85', fontSize: 12 }} />
                    <Tooltip formatter={(value) => [`$${value}k`, 'Gastos']} />
                    <Area type="monotone" dataKey="total" stroke="#477b58" strokeWidth={2.5} fill="url(#greenFill)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </article>

            <article className="panel category-panel">
              <div className="panel-heading"><div><p>Distribución</p><h2>Por categoría</h2></div></div>
              <div className="donut-row">
                <div className="donut">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={categoryData} dataKey="value" innerRadius={58} outerRadius={78} strokeWidth={3} stroke="#fff">
                        {categoryData.map((item) => <Cell key={item.name} fill={item.color} />)}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="donut-label"><strong>38%</strong><span>Combustible</span></div>
                </div>
                <div className="legend">
                  {categoryData.map((item) => (
                    <div key={item.name}><span><i style={{ background: item.color }} />{item.name}</span><strong>{item.value}%</strong></div>
                  ))}
                </div>
              </div>
            </article>
          </section>

          <section className="bottom-grid">
            <article className="panel recent-panel">
              <div className="panel-heading">
                <div><p>Actividad reciente</p><h2>Últimos movimientos</h2></div>
                <button onClick={() => setActive('Movimientos')}>Ver todos <ArrowUpRight size={14} /></button>
              </div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Movimiento</th><th>Unidad</th><th>Estado</th><th className="amount">Monto</th></tr></thead>
                  <tbody>
                    {filtered.slice(0, 5).map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="movement">
                            <span className="category-icon" style={{ background: item.color }}>
                              {item.category === 'Gasolina' ? <Fuel size={16} /> : item.category === 'Mantenimiento' ? <Wrench size={16} /> : item.category === 'Casetas' ? <MapPin size={16} /> : <Coffee size={16} />}
                            </span>
                            <div><strong>{item.concept}</strong><span>{item.category} · {item.date}</span></div>
                          </div>
                        </td>
                        <td><strong className="unit">{item.unit}</strong><span className="person">{item.person}</span></td>
                        <td><span className={`status ${item.status.toLowerCase()}`}>{item.status === 'Aprobado' ? <CheckCircle2 size={13} /> : <Clock3 size={13} />}{item.status}</span></td>
                        <td className="amount">{money(item.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="panel alerts-panel">
              <div className="panel-heading"><div><p>Revisión</p><h2>Atención requerida</h2></div></div>
              <div className="alert-list">
                <div className="alert-item">
                  <span className="alert-icon amber"><AlertTriangle size={17} /></span>
                  <div><strong>3 comprobantes pendientes</strong><p>Esperan aprobación contable</p></div>
                  <button onClick={() => setActive('Comprobantes')}><ArrowUpRight size={16} /></button>
                </div>
                <div className="alert-item">
                  <span className="alert-icon green"><WalletCards size={17} /></span>
                  <div><strong>Anticipo por comprobar</strong><p>Jorge Luis · RASS-02</p></div>
                  <strong className="alert-amount">$50</strong>
                </div>
              </div>
            </article>
          </section>
        </div>
      </main>
      {toast && <div className="toast"><CheckCircle2 size={16} /> {toast}</div>}
    </div>
  )
}

export default App
