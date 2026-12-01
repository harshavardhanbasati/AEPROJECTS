import {
  Activity,
  Cpu,
  FlaskConical,
  Gauge,
  Wrench,
  Zap,
} from 'lucide-react';
import type { CapabilityIconName } from '../../data/solutions';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: CapabilityIconName;
}

function renderIcon(icon: CapabilityIconName) {
  const props = { size: 20, strokeWidth: 1.75, 'aria-hidden': true as const };
  switch (icon) {
    case 'gauge':
      return <Gauge {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'flask':
      return <FlaskConical {...props} />;
    case 'activity':
      return <Activity {...props} />;
    case 'wrench':
      return <Wrench {...props} />;
  }
}

export function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <article className="card card--interactive service-card">
      <div className="service-card__icon">{renderIcon(icon)}</div>
      <h3 className="h3">{title}</h3>
      <p className="service-card__desc">{description}</p>
    </article>
  );
}
