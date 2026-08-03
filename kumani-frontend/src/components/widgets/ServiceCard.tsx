import { Link } from 'react-router-dom';

interface ServiceCardProps {
  title: string;
  description: string;
  price: string;
  icon: string;
  color: string;
  linkTo?: string;
}

export const ServiceCard = ({
  title,
  description,
  price,
  icon,
  color,
  linkTo,
}: ServiceCardProps) => {
  return (
    <div
      className="service-card"
      style={{
        borderLeft: `${color === 'red' ? '4px solid' : ''} ${color || '#3498db'}4`,
        backgroundColor: color === 'red' ? '#f8d7da' : 'white',
        padding: '1rem 1.5rem',
        borderRadius: '8px',
        marginBottom: '1rem',
        transition: 'all 0.3s ease',
        cursor: linkTo ? 'pointer' : 'default',
      }}
    >
      <div className="service-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <p style={{ fontWeight: 'bold' }}>Pricing: {price}</p>
      {linkTo && (
        <Link to={linkTo} className="service-link" style={{ color: color }}>
          Learn More →
        </Link>
      )}
    </div>
  );
};