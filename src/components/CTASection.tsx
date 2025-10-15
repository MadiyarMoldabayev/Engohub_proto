import Link from 'next/link'
import { ArrowRightIcon, PhoneIcon } from '@heroicons/react/24/outline'

export default function CTASection() {
  return (
    <div className="bg-primary-600">
      <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to transform your engineering operations?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-100">
            Join hundreds of engineering teams who have already improved their efficiency, 
            reduced costs, and enhanced project delivery with Engohub.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/contact"
              className="bg-white px-6 py-3 text-base font-semibold leading-7 text-primary-600 shadow-sm hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-lg transition-colors duration-200 inline-flex items-center gap-2"
            >
              Get Started Today
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="text-base font-semibold leading-7 text-white hover:text-primary-100 transition-colors duration-200 inline-flex items-center gap-2"
            >
              <PhoneIcon className="h-4 w-4" />
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
