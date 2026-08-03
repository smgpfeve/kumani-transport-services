import { Link } from 'react-router-dom';
import { ServiceCard } from '../../components/widgets/ServiceCard';
import ServicesStyles from './Services.css';

export default function Services() {
  const services = [
    {
      title: "Septic Tank Pumping",
      description: "Professional removal of accumulated solids from septic tanks to prevent system failure and maintain optimal performance.",
      icon: "🚰",
      color: "#009933",
      linkTo: "/booking"
    },
    {
      title: "Septic Tank Cleaning",
      description: "Comprehensive cleaning service that removes sludge, scum, and debris to extend the life of your septic system.",
      icon: "🧼",
      color: "#009933",
      linkTo: "/booking"
    },
    {
      title: "Septic Waste Collection and Removal",
      description: "Safe and hygienic collection and transportation of septic waste to approved disposal facilities.",
      icon: "🗑️",
      color: "#009933",
      linkTo: "/booking"
    },
    {
      title: "Residential Septic Servicing",
      description: "Specialized septic services tailored for homeowners including maintenance, inspections, and emergency repairs.",
      icon: "🏠",
      color: "#009933",
      linkTo: "/booking"
    },
    {
      title: "Commercial Septic Servicing",
      description: "Professional septic services for businesses, restaurants, hotels, and industrial facilities.",
      icon: "🏢",
      color: "#009933",
      linkTo: "/booking"
    },
    {
      title: "Emergency Septic Waste Removal",
      description: "24/7 emergency response for septic system failures, backups, and urgent waste removal needs.",
      icon: "🚨",
      color: "#dc3545",
      linkTo: "/booking"
    },
    {
      title: "After-Hours Septic Service",
      description: "Extended service hours for situations requiring immediate attention outside normal business hours.",
      icon: "🌙",
      color: "#009933",
      linkTo: "/booking"
    },
    {
      title: "Scheduled Septic Maintenance",
      description: "Regular maintenance programs to prevent system failures and extend the lifespan of your septic system.",
      icon: "📅",
      color: "#009933",
      linkTo: "/booking"
    },
    {
      title: "One-off and Recurring Servicing",
      description: "Flexible service options including single visits or scheduled recurring maintenance plans.",
      icon: "🔄",
      color: "#009933",
      linkTo: "/booking"
    }
  ];

  return (
    <div className="services-page">
      <ServicesStyles />
      <div className="container">
        <header className="page-header">
          <h1>Our Septic Services</h1>
          <p className="page-description">
            Comprehensive septic waste removal and maintenance services for residential and commercial properties.
          </p>
        </header>

        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
              color={service.color}
              linkTo={service.linkTo}
            />
          ))}
        </div>

        <div className="cta-section">
          <p>Need professional septic services? Contact us today to schedule your appointment.</p>
          <div className="buttons">
            <Link to="/booking" className="btn btn-primary btn-lg">Book Service Now</Link>
            <Link to="/contact" className="btn btn-secondary btn-lg">Contact Us</Link>
          </div>
        </div>
      </div>
    </div>
  );
}