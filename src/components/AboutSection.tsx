import Link from 'next/link'
import { CheckIcon } from '@heroicons/react/24/outline'

const features = [
  {
    name: 'Expert Team',
    description: 'Experienced engineers and project managers with proven track records.',
  },
  {
    name: 'Comprehensive Solutions',
    description: 'End-to-end engineering management from planning to execution.',
  },
  {
    name: 'Industry Best Practices',
    description: 'Latest methodologies and standards in engineering management.',
  },
  {
    name: 'Scalable Approach',
    description: 'Solutions that grow with your organization and project needs.',
  },
]

export default function AboutSection() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-base font-semibold leading-7 text-primary-600">About Engohub</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Turning engineering challenges into success stories
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Engohub is dedicated to revolutionizing engineering management for organizations 
            by providing tailored solutions to overcome their unique technical and operational 
            challenges. Our team combines extensive engineering expertise with proven project 
            management methodologies.
          </p>
        </div>
        
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <CheckIcon className="h-5 w-5 flex-none text-primary-600" aria-hidden="true" />
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        
        <div className="mt-16 flex justify-center">
          <Link
            href="/about"
            className="btn-secondary"
          >
            Learn More About Us
          </Link>
        </div>
      </div>
    </div>
  )
}
