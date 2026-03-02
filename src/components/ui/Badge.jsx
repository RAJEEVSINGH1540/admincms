const Badge = ({ children, className = '' }) => (
  <span className={`text-xs px-3 py-1 rounded-full shadow-sm font-medium ${className}`}>
    {children}
  </span>
)

export default Badge