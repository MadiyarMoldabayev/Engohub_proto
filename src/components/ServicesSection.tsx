import Link from 'next/link'
import { 
  ChartBarIcon, 
  UserGroupIcon, 
  ShieldCheckIcon, 
  AcademicCapIcon,
  DocumentTextIcon,
  CogIcon
} from '@heroicons/react/24/outline'

const services = [
  {
    name: 'Project Management',
    description: 'Comprehensive project planning, execution, and monitoring solutions.',
    icon: ChartBarIcon,
    href: '/services#project-management',
  },
  {
    name: 'Resource Planning',
    description: 'Optimize team allocation and resource utilization for maximum efficiency.',
    icon: UserGroupIcon,
    href: '/services#resource-planning',
  },
  {
    name: 'Quality Assurance',
    description: 'Implement robust QA processes and standards for consistent results.',
    icon: ShieldCheckIcon,
    href: '/services#quality-assurance',
  },
  {
    name: 'Training & Development',
    description: 'Professional development programs and certification courses.',
    icon: AcademicCapIcon,
    href: '/trainings',
  },
  {
    name: 'Documentation Hub',
    description: 'Centralized knowledge management and documentation systems.',
    icon: DocumentTextIcon,
    href: '/services#documentation',
  },
  {
    name: 'Technical Consulting',
    description: 'Expert guidance on engineering challenges and best practices.',
    icon: CogIcon,
    href: '/services#consulting',
  },
]

export default function ServicesSection() {
  return (
    <div className="py-24 sm:py-32 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary-600">Our Services</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Comprehensive engineering solutions
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            We offer dedicated engineering services and in-depth training to empower teams, 
            helping them achieve their goals with greater efficiency and impact.
          </p>
        </div>
        
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.name} className="card hover:shadow-xl transition-all duration-200">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <service.icon className="h-5 w-5 flex-none text-primary-600" aria-hidden="true" />
                  {service.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto mb-4">{service.description}</p>
                  <Link
                    href={service.href}
                    className="text-primary-600 hover:text-primary-700 font-medium text-sm"
                  >
                    Learn more →
                  </Link>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        
        <div className="mt-16 flex justify-center">
          <Link
            href="/services"
            className="btn-primary"
          >
            View All Services
          </Link>
        </div>
      </div>
    </div>
  )
}
