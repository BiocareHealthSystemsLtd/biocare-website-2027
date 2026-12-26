const steps = [
  {
    title: 'Tell us what you need',
    text: 'We ask about your patients or test volumes, your power supply and your budget, then suggest equipment that fits.',
  },
  {
    title: 'Get a written quote',
    text: 'It lists the models, accessories, warranty and delivery time.',
  },
  {
    title: 'We deliver and install',
    text: 'We test the equipment in our Nairobi workshop, bring it to you, then assemble and calibrate it on site.',
  },
  {
    title: 'We train your staff and stay in touch',
    text: 'Your team learns to use the machine. After that we supply reagents and spare parts, and service it.',
  },
]

/** The four steps from first question to working machine. They happen in this order. */
export function BuyingSteps() {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(({ title, text }, index) => (
        <li key={title} className="border-t border-rule pt-4">
          <h3 className="text-h3 font-semibold">
            {index + 1}. {title}
          </h3>
          <p className="mt-2">{text}</p>
        </li>
      ))}
    </ol>
  )
}
