import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { getSemaforo } from '../services/oracleService'

export default function Graficas({ productos }) {
  const rojos = productos.filter(p => getSemaforo(p) === 'rojo').length
  const amarillos = productos.filter(p => getSemaforo(p) === 'amarillo').length
  const verdes = productos.filter(p => getSemaforo(p) === 'verde').length

  const dataSemaforo = [
    { name: 'En Stock', value: verdes, color: '#22c55e' },
    { name: 'Por Terminarse', value: amarillos, color: '#eab308' },
    { name: 'Corto / Agotado', value: rojos, color: '#ef4444' },
  ]

  const porCategoria = productos.reduce((acc, p) => {
    const existe = acc.find(a => a.categoria === p.categoria)
    if (existe) existe.stock += p.stock
    else acc.push({ categoria: p.categoria, stock: p.stock })
    return acc
  }, [])

  return (
    <div className="graficas">
      <div className="grafica-card">
        <h3>🚦 Estado del Inventario</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={dataSemaforo} dataKey="value" nameKey="name" outerRadius={80} label>
              {dataSemaforo.map((e, i) => <Cell key={i} fill={e.color} />)}
            </Pie>
            <Tooltip /><Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="grafica-card">
        <h3>📊 Stock por Categoría</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={porCategoria}>
            <XAxis dataKey="categoria" fontSize={11} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="stock" fill="#4f46e5" radius={[8,8,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}