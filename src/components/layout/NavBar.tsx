import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { navItems } from '../../data/nav'

export function NavBar() {
  return (
    <div className="fixed inset-x-0 top-0 z-20 border-b border-white/10 bg-slate-950/65 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-4 overflow-x-auto px-4 py-4 sm:px-6 lg:px-8">
        <motion.div layout className="mr-3 flex items-center gap-3 whitespace-nowrap rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 shadow-glow">
          <div className="h-2 w-2 rounded-full bg-cyan-300" />
          <span className="font-semibold tracking-[0.24em] text-cyan-100">STAT LAB 3D</span>
        </motion.div>
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group relative flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-2 text-sm transition ${
                  isActive
                    ? 'border-white/20 bg-white/10 text-white'
                    : 'border-transparent bg-transparent text-slate-400 hover:border-white/10 hover:bg-white/5 hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={15} className={isActive ? 'text-cyan-300' : 'text-slate-500 group-hover:text-cyan-200'} />
                  <span>{item.title}</span>
                </>
              )}
            </NavLink>
          )
        })}
      </div>
    </div>
  )
}
