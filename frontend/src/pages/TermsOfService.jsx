/** @format */

import React from 'react';
import { motion } from 'framer-motion';

const termsSections = [
	{
		title: '1. Acceptance of Terms',
		paragraphs: [
			'By accessing or using the SVNR Constructions website, submitting a property enquiry, or interacting with our online services, you agree to these Terms of Service to the extent applicable.',
			'If you do not agree, please discontinue use of the website.',
		],
	},
	{
		title: '2. About Our Services',
		intro: 'SVNR Constructions provides information about its real estate developments, including SVNR - The Ayati and other projects.',
		items: [
			'Project information and promotional materials.',
			'Property enquiry and site-visit requests.',
			'Brochures, floor plans and project specifications.',
			'Indicative pricing and unit availability.',
			'Customer assistance and sales consultations.',
			'Booking-related information and coordination.',
		],
		paragraphs: [
			'Our website and marketing channels may offer:',
		],
	},
	{
		title: '3. Accuracy of Project Information',
		paragraphs: [
			'We endeavor to provide accurate and updated project information.',
			'However, project descriptions, photographs, illustrations, amenities, layouts, prices, offers, construction schedules and availability may change, subject to applicable laws, approvals and contractual obligations.',
			'Artistic impressions, computer-generated images and illustrative representations are identified as such and should not be treated as photographs of completed facilities.',
			'Prospective purchasers should verify applicable project approvals, sanctioned plans, specifications, pricing and contractual documents before making a purchase decision.',
			'Nothing in these Terms limits any statutory disclosure obligation or purchaser right.',
		],
	},
	{
		title: '4. RERA and Regulatory Compliance',
		paragraphs: [
			'Where applicable, project advertisements and information will include the relevant registration particulars required under the Real Estate (Regulation and Development) Act, 2016, and applicable Telangana rules.',
			'Prospective buyers should verify project details through the relevant regulatory authority.',
		],
	},
	{
		title: '5. Pricing and Availability',
		paragraphs: [
			'Prices, offers, payment plans and unit availability displayed through our website or advertisements are subject to verification and applicable terms.',
			'A website enquiry, social media interaction or site visit does not constitute a confirmed reservation or allotment.',
			'Any booking, allotment or sale will be governed by the applicable executed documents and relevant law.',
		],
	},
	{
		title: '6. Property Enquiries and Site Visits',
		paragraphs: [
			'By submitting an enquiry, you authorize us to use the information provided to respond to your request and coordinate relevant property-related services, in accordance with our Privacy Policy and applicable law.',
			'Site visits are subject to appointment confirmation, accessibility and project-site safety requirements.',
		],
	},
	{
		title: '7. Advertising and Promotional Offers',
		paragraphs: [
			'SVNR Constructions may conduct marketing activities through social media, digital advertising, print media, outdoor advertising, events, exhibitions and other promotional channels.',
			'Any advertised offer is subject to its published eligibility conditions, validity period and applicable legal requirements.',
			'No advertisement should be interpreted as a guaranteed investment return, appreciation commitment, rental yield or financing approval unless expressly supported by a separate legally valid agreement.',
		],
	},
	{
		title: '8. Third-Party Service Providers',
		paragraphs: [
			'We may work with authorized sales agencies, marketing partners, channel partners and financial service providers.',
			'Any financing arrangement is subject to the independent assessment and terms of the relevant bank or financial institution.',
			'SVNR Constructions does not guarantee loan sanction, interest rates or financing eligibility.',
		],
	},
	{
		title: '9. Intellectual Property',
		paragraphs: [
			'Website content, project photographs, graphics, designs, trademarks, brochures, videos and other materials belong to SVNR Constructions or their respective rights holders.',
			'Users may view or download publicly available materials for personal property evaluation but may not reproduce or commercially distribute them without authorization.',
		],
	},
	{
		title: '10. Acceptable Use',
		paragraphs: [
			'Users must not misuse the website, submit fraudulent enquiries, attempt unauthorized access, interfere with website operations or use website content for unlawful purposes.',
		],
	},
	{
		title: '11. Privacy and Communications',
		paragraphs: [
			'Personal information is handled in accordance with our Privacy Policy.',
			'Submission of a property enquiry does not automatically constitute unrestricted consent to receive unrelated promotional messages.',
			'Marketing communications will be managed in accordance with applicable consent and communication requirements.',
		],
	},
	{
		title: '12. Limitation of Liability',
		paragraphs: [
			"To the extent permitted by applicable law, SVNR Constructions is not responsible for interruptions, technical errors or third-party service failures beyond its reasonable control.",
			'Nothing in these Terms excludes or restricts liability, remedies or statutory rights that cannot lawfully be excluded, including applicable consumer protection and real estate regulatory rights.',
		],
	},
	{
		title: '13. Governing Law and Disputes',
		paragraphs: [
			'These Terms are governed by the laws of India.',
			'Subject to applicable mandatory consumer protection, RERA and other statutory jurisdiction provisions, disputes concerning website use will be subject to the competent courts at Hyderabad, Telangana.',
		],
	},
	{
		title: '14. Amendments',
		paragraphs: [
			'SVNR Constructions may update these Terms periodically. Revised Terms will be published on the website with the updated effective date.',
		],
	},
];

const TermsOfService = () => {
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
						Terms of Service
					</h1>
					<p className='text-stone-400'>
						SVNR Constructions
					</p>
					<p className='text-stone-400 mt-2'>
						Effective Date: <span className='text-white'>10 October 2026</span>
					</p>
				</header>

				<div className='space-y-10'>
					{termsSections.map((section) => (
						<section key={section.title}>
							<h2 className='text-2xl md:text-3xl font-bold mb-5 text-yellow-500'>
								{section.title}
							</h2>
							{section.intro && (
								<p className='text-stone-300 leading-relaxed mb-4'>
									{section.intro}
								</p>
							)}
							{section.paragraphs?.map((paragraph) => (
								<p key={paragraph} className='text-stone-300 leading-relaxed mb-4 last:mb-0'>
									{paragraph}
								</p>
							))}
							{section.items && (
								<ul className='space-y-3 mb-5 list-disc pl-6 text-stone-300 leading-relaxed marker:text-yellow-500'>
									{section.items.map((item) => (
										<li key={item}>{item}</li>
									))}
								</ul>
							)}
						</section>
				 ))}

					<section>
						<h2 className='text-2xl md:text-3xl font-bold mb-5 text-yellow-500'>
							15. Contact Information
						</h2>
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
					</section>
				</div>

				<footer className='border-t border-white/10 mt-12 pt-6 text-stone-500 text-sm'>
					&copy; 2026 SVNR Constructions. All Rights Reserved.
				</footer>
			</article>
		</motion.main>
	);
};

export default TermsOfService;
