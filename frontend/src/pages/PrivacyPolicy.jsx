/** @format */

import React from 'react';
import { motion } from 'framer-motion';

const policySections = [
	{
		title: '1. Introduction',
		paragraphs: [
			'SVNR Constructions ("SVNR", "we", "us" or "our") respects your privacy and is committed to protecting personal information collected through our website, real estate projects, digital advertisements, social media platforms, customer interactions and offline marketing activities.',
			'This Privacy Policy explains how we collect, use, disclose, retain and safeguard your information when you interact with SVNR Constructions, including enquiries relating to SVNR - The Ayati and our other real estate projects.',
		],
	},
	{
		title: '2. Information We Collect',
		intro: 'Depending on your interaction with us, we may collect:',
		items: [
			'Full name, mobile number and email address.',
			'Residential location, city and communication preferences.',
			'Property preferences, budget, unit type and purchase requirements.',
			'Preferred site-visit dates and enquiry details.',
			'Information voluntarily provided during sales discussions or booking enquiries.',
			'Website usage information, cookies, device identifiers and advertising interaction data.',
			'Lead information submitted through Facebook, Instagram, Google Ads, WhatsApp, website forms, events, exhibitions and offline campaigns.',
		],
		paragraphs: [
			'Where necessary for a transaction, additional information may be requested separately with an appropriate notice.',
		],
	},
	{
		title: '3. How We Use Your Information',
		intro: 'We may use personal information to:',
		items: [
			'Respond to property enquiries and provide requested project details.',
			'Share brochures, floor plans, availability and pricing information.',
			'Schedule site visits, meetings and customer consultations.',
			'Contact prospective buyers through phone calls, email, SMS or WhatsApp.',
			'Process expressions of interest, bookings and related customer requests.',
			'Improve our website, services and customer experience.',
			'Measure advertising effectiveness and campaign performance.',
			'Send promotional communications about SVNR projects where permitted by applicable law and your communication preferences.',
			'Comply with applicable legal and regulatory obligations.',
		],
	},
	{
		title: '4. Social Media and Digital Advertising',
		paragraphs: [
			'SVNR Constructions may advertise through platforms including Meta (Facebook and Instagram), Google, YouTube and other digital channels.',
			'When you submit an enquiry through an advertisement or lead-generation form, we may receive the information you provide and use it for the purposes disclosed at collection.',
			'We may use advertising technologies, including cookies, pixels and conversion measurement tools, subject to applicable law and required consent or preferences.',
			"Information collected through third-party platforms may also be subject to those platforms' privacy policies.",
		],
	},
	{
		title: '5. Sharing of Information',
		intro: 'SVNR Constructions may share relevant information, where necessary and lawfully permitted, with:',
		items: [
			'Authorized sales and marketing agencies.',
			'Project sales representatives and channel partners.',
			'Customer relationship management and technology service providers.',
			'Website hosting, advertising and communication service providers.',
			'Banks and financial institutions where the customer requests financing assistance.',
			'Government, regulatory or legal authorities where required.',
		],
		paragraphs: [
			'Authorized service providers are expected to use information only for approved purposes and apply appropriate confidentiality and security measures.',
			'We do not sell customer personal information to unrelated third parties.',
		],
	},
	{
		title: '6. WhatsApp, Telephone and Email Communications',
		paragraphs: [
			'By submitting an enquiry, you may request or consent to communications relating to your property enquiry through your selected channels.',
			'Promotional communications will be sent only where permitted by applicable law and relevant consent or communication preferences.',
			'You may request to stop promotional communications by replying STOP, using an available unsubscribe facility or contacting us through the details below.',
			'Withdrawal from promotional communications will not prevent necessary transactional or legally required communications.',
		],
	},
	{
		title: '7. Cookies and Tracking Technologies',
		paragraphs: [
			'Our website may use essential cookies and, where implemented, analytics and advertising technologies to understand website performance and improve marketing campaigns.',
			'Where required, we will obtain consent before activating non-essential tracking technologies. You may also manage certain preferences through your browser or available website controls.',
		],
	},
	{
		title: '8. Data Security and Retention',
		paragraphs: [
			'We take reasonable technical and organizational measures designed to protect personal information against unauthorized access, disclosure, alteration or loss.',
			'We retain personal information only for as long as necessary for the stated purposes, subject to applicable legal obligations, dispute resolution requirements and our documented retention schedule.',
			'When information is no longer required, it will be deleted or anonymized as appropriate.',
		],
	},
	{
		title: '9. Your Privacy Rights',
		paragraphs: [
			'Subject to applicable law, you may request access to information about your personal data, correction or updating of inaccurate information, erasure where applicable, withdrawal of consent and grievance redressal.',
			'Requests may be submitted using the privacy contact details below. We may verify your identity before processing a request.',
		],
	},
	{
		title: "10. Children's Privacy",
		paragraphs: [
			'Our property marketing and enquiry services are intended for adults. We do not knowingly seek to collect personal information directly from children for marketing purposes.',
		],
	},
	{
		title: '11. Third-Party Websites',
		paragraphs: [
			'Our website or advertisements may link to external websites, including social media, maps and financial service providers.',
			'SVNR Constructions is not responsible for the independent privacy practices of those third-party services.',
		],
	},
	{
		title: '12. Changes to This Policy',
		paragraphs: [
			'We may update this Privacy Policy periodically to reflect changes in our operations, technologies or applicable laws.',
			'The latest version will be published on our website with its effective date.',
		],
	},
];

const PrivacyPolicy = () => {
	return (
		<motion.main
			initial={{ opacity: 0, y: -30 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6, ease: 'easeOut' }}
			className='min-h-screen bg-black text-white pt-32 pb-20'
		>
			<article className='max-w-5xl mx-auto px-4 md:px-8'>
				<header className='border-b border-white/10 pb-8 mb-10'>
					<h1 className='text-4xl md:text-6xl font-bold tracking-tight text-white mb-4'>
						Privacy Policy
					</h1>
					<p className='text-stone-400'>
						SVNR Constructions
					</p>
					<p className='text-stone-400 mt-2'>
						Effective Date: <span className='text-white'>10 October 2026</span>
					</p>
				</header>

				<div className='space-y-10'>
					{policySections.map((section) => (
						<section key={section.title}>
							<h2 className='text-2xl md:text-3xl font-bold mb-5 text-yellow-500'>
								{section.title}
							</h2>
							{section.intro && (
								<p className='text-stone-300 leading-relaxed mb-4'>
									{section.intro}
								</p>
							)}
							{section.items && (
								<ul className='space-y-3 mb-5 list-disc pl-6 text-stone-300 leading-relaxed marker:text-yellow-500'>
									{section.items.map((item) => (
										<li key={item}>{item}</li>
									))}
								</ul>
							)}
							{section.paragraphs?.map((paragraph) => (
								<p key={paragraph} className='text-stone-300 leading-relaxed mb-4 last:mb-0'>
									{paragraph}
								</p>
							))}
						</section>
					))}

					<section>
						<h2 className='text-2xl md:text-3xl font-bold mb-5 text-yellow-500'>
							13. Contact and Grievance Redressal
						</h2>
						<p className='text-stone-300 leading-relaxed mb-5'>
							For privacy-related enquiries, data requests or complaints, please contact:
						</p>
						<address className='not-italic border border-white/10 bg-stone-950 p-6 rounded-sm text-stone-300 leading-relaxed'>
							<p className='font-bold text-white mb-3'>SVNR Constructions</p>
							<p>
								Website:{' '}
								<a
									href='https://www.svnrconstructions.com'
									target='_blank'
									rel='noopener noreferrer'
									className='text-yellow-500 hover:text-yellow-300 transition-colors'
								>
									www.svnrconstructions.com
								</a>
							</p>
							<p>
								Email:{' '}
								<a
									href='mailto:svnrconstruction@gmail.com'
									className='text-yellow-500 hover:text-yellow-300 transition-colors'
								>
									svnrconstruction@gmail.com
								</a>
							</p>
							<p>
								Phone:{' '}
								<a
									href='tel:+919100056222'
									className='text-yellow-500 hover:text-yellow-300 transition-colors'
								>
									9100056222
								</a>
							</p>
						</address>
						<p className='text-stone-300 leading-relaxed mt-5'>
							We will address requests and grievances in accordance with applicable law.
						</p>
					</section>
				</div>

				<footer className='border-t border-white/10 mt-12 pt-6 text-stone-500 text-sm'>
					&copy; 2026 SVNR Constructions. All Rights Reserved.
				</footer>
			</article>
		</motion.main>
	);
};

export default PrivacyPolicy;
