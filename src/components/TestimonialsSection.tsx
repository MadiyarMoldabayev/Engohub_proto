import { StarIcon } from '@heroicons/react/24/solid'

const testimonials = [
  {
    body: 'Engohub transformed our project management approach. The efficiency gains have been remarkable, and our team productivity has increased by 40%.',
    author: {
      name: 'Sarah Johnson',
      handle: 'Engineering Director',
      company: 'TechCorp Solutions',
    },
  },
  {
    body: 'The training programs are exceptional. Our engineers gained valuable skills that directly improved our project delivery quality and timeline adherence.',
    author: {
      name: 'Michael Chen',
      handle: 'Project Manager',
      company: 'InnovateLabs',
    },
  },
  {
    body: 'Their consulting services helped us optimize our resource allocation and reduce project costs by 25%. Highly recommended for any engineering organization.',
    author: {
      name: 'Emily Rodriguez',
      handle: 'CTO',
      company: 'FutureTech Inc.',
    },
  },
]

export default function TestimonialsSection() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-lg font-semibold leading-8 tracking-tight text-primary-600">Testimonials</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            What our clients say
          </p>
        </div>
        
        <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
          <div className="-mt-8 sm:-mx-4 sm:columns-2 sm:text-[0] lg:columns-3">
            {testimonials.map((testimonial, testimonialIdx) => (
              <div key={testimonialIdx} className="pt-8 sm:inline-block sm:w-full sm:px-4">
                <figure className="rounded-2xl bg-gray-50 p-8 text-sm leading-6">
                  <div className="flex gap-x-1 text-primary-600">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="h-5 w-5 flex-none" />
                    ))}
                  </div>
                  <blockquote className="text-gray-900">
                    <p>"{testimonial.body}"</p>
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-x-4">
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.author.name}</div>
                      <div className="text-gray-600">{testimonial.author.handle}</div>
                      <div className="text-gray-500">{testimonial.author.company}</div>
                    </div>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
