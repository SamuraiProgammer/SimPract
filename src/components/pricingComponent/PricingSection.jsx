// components/pricingComponent/PricingSection.jsx

import { useState } from 'react';

const plans = [
  {
    name: 'Starter',
    badge: 'New practice',
    normalPrice: 49,
    promoPriceLong: 15,     // for 12 months in screenshot 1
    promoPriceShort: 24.50, // for 3 months in screenshot 2
    promoLabelLong: 'for 12 months¹ then $49/month',
    promoLabelShort: '/month for 3 months² then $49/month',
    savings: 'Save up to $408 your first year',
    appointments: '5 appointments/month',
    clinicians: '1 clinician',
    isPopular: false,
    buttonText: 'See offer details',
    buttonVariant: 'outline', // gray/white
    features: [
      'Free credentialing support³',
      'Basic diagnostic and treatment plans',
      'Online appointment requests',
      'Integrated measurement-based care',
      'Electronic claim filing',
    ],
  },
  {
    name: 'Starter',
    badge: null,
    normalPrice: 49,
    promoPriceLong: 24.50,
    promoPriceShort: 24.50,
    promoLabelLong: '/month for 3 months² then $49/month',
    promoLabelShort: '/month for 3 months² then $49/month',
    savings: '50% off 3 months',
    appointments: 'Unlimited appointments/month',
    clinicians: '1 clinician',
    isPopular: false,
    buttonText: 'Start free trial',
    buttonVariant: 'primary', // orange/yellow
    features: [
      'Free credentialing support³',
      'Basic diagnostic and treatment plans',
      'Online appointment requests',
      'Integrated measurement-based care',
      'Electronic claim filing',
    ],
  },
  {
    name: 'Essential',
    badge: 'Most popular',
    normalPrice: 79,
    promoPriceLong: 39.50,
    promoPriceShort: 39.50,
    promoLabelLong: '/month for 3 months² then $79/month',
    promoLabelShort: '/month for 3 months² then $79/month',
    savings: '50% off 3 months',
    appointments: 'Unlimited appointments/month',
    clinicians: '1 clinician',
    isPopular: true,
    buttonText: 'Start free trial',
    buttonVariant: 'primary',
    features: [
      'Everything in Starter, and:',
      'Appointment reminders',
      'Calendar sync',
      'Customizable treatment plans',
      'Wiley Treatment Planners',
      '10 free insurance claims/mo',
    ],
  },
  {
    name: 'Plus',
    badge: null,
    normalPrice: 99,
    promoPriceLong: 49.50,
    promoPriceShort: 49.50,
    promoLabelLong: '/month for 3 months² then $99/month',
    promoLabelShort: '/month for 3 months² then $99/month',
    savings: '50% off 3 months',
    appointments: 'Unlimited appointments/month',
    clinicians: '+1 clinicians',
    extraClinicianNote: 'Add clinicians starting at $74/clinician',
    isPopular: false,
    buttonText: 'Start free trial',
    buttonVariant: 'primary',
    features: [
      'Everything in Essential, and:',
      'Group appointments',
      'Group telehealth',
      'Premium support phone line',
      'Automatic insurance status checks',
      '35 free insurance claims/mo',
      'Add team members',
    ],
  },
];

export default function PricingSection() {
  const [isLongTrial, setIsLongTrial] = useState(true); // true = 30-day, false = 7-day

  return (
    <section className="py-16 bg-[#ebd7fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headline */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Start your free trial today
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            No credit card required. All plans billed monthly—cancel anytime.
          </p>

          {/* Toggle */}
          <div className="mt-8 inline-flex items-center bg-white border border-gray-300 rounded-full p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setIsLongTrial(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                isLongTrial
                  ? 'bg-emerald-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              30-day trial
            </button>
            <button
              type="button"
              onClick={() => setIsLongTrial(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                !isLongTrial
                  ? 'bg-emerald-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              7-day trial
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => {
            const promoPrice = isLongTrial ? plan.promoPriceLong : plan.promoPriceShort;
            const promoLabel = isLongTrial ? plan.promoLabelLong : plan.promoLabelShort;

            return (
              <div
  key={index}
  className={`relative bg-white rounded-2xl shadow-lg overflow-hidden border flex flex-col h-full ${
    plan.isPopular
      ? 'border-emerald-500 ring-2 ring-emerald-500'
      : 'border-gray-200'
  }`}
>
  {plan.isPopular && (
    <div className="absolute top-0 right-0 bg-emerald-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
      ★ Most popular
    </div>
  )}

  {/* Entire content wrapper */}
  <div className="p-6 flex flex-col flex-grow">

    {/* Title + Badge */}
    <div className="flex items-baseline">
      <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
      {plan.badge && (
        <span className="ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
          {plan.badge}
        </span>
      )}
    </div>

    {/* Price */}
    <div className="mt-4">
      <span className="text-5xl font-extrabold text-gray-900">
        ${promoPrice}
      </span>
      <span className="text-xl font-medium text-gray-500">/month</span>
    </div>

    <p className="mt-1 text-sm text-gray-600">{promoLabel}</p>

    {plan.savings && (
      <p className="mt-2 inline-block bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
        {plan.savings}
      </p>
    )}

    {/* Appointments + Clinicians */}
    <div className="mt-6 space-y-4">
      <div className="text-gray-700 text-lg font-medium">
        {plan.appointments}
      </div>
      <div className="text-gray-700 text-lg font-medium">
        {plan.clinicians}
        {plan.extraClinicianNote && (
          <span className="ml-2 text-sm text-gray-500">
            {plan.extraClinicianNote}
          </span>
        )}
      </div>
    </div>

    {/* Features */}
    <div className="mt-6 border-t border-gray-100 pt-6 flex-grow">
      <ul className="space-y-3 text-sm text-gray-700">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start">
            <span className="mr-2">•</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href="#"
        className="mt-4 inline-block text-sm text-emerald-600 hover:underline"
      >
        See all features
      </a>
    </div>

    {/* Button pushed to bottom */}
    <button
      className={`mt-8 w-full py-3 px-6 rounded-full font-medium text-lg ${
        plan.buttonVariant === 'primary'
          ? 'bg-[#722ed1] hover:bg-[#722ed1] text-white'
          : 'border border-[#123333] hover:bg-[#d8bd14] hover:border-[#d8bd14] hover:text-white text-[#123333]'
      } transition-colors`}
    >
      {plan.buttonText}
    </button>

  </div>
</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}