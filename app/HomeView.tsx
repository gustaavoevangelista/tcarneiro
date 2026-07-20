'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { getDictionary, type Locale } from './i18n/content';

const formSchema = z.object({
	name: z.string().min(2, 'Indique o seu nome'),
	phone: z.string().min(9, 'Indique um contacto válido'),
	email: z.string().email('Email inválido').optional().or(z.literal('')),
	service: z.string().min(1, 'Escolha o tipo de serviço'),
	details: z
		.string()
		.min(10, 'Descreva a necessidade em pelo menos 10 caracteres'),
});

type FormValues = z.infer<typeof formSchema>;

export default function HomeView({ locale = 'pt' }: { locale?: Locale }) {
	const t = getDictionary(locale);
	const [submitted, setSubmitted] = useState(false);
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting },
	} = useForm<FormValues>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: '',
			phone: '',
			email: '',
			service: '',
			details: '',
		},
	});

	const onSubmit = async (values: FormValues) => {
		await new Promise((resolve) => window.setTimeout(resolve, 600));
		console.log(values);
		setSubmitted(true);
		reset();
	};

	return (
		<div className='min-h-screen bg-[var(--graphite)] text-[var(--limestone)]'>
			<header className='sticky top-0 z-50 border-b border-white/10 bg-[rgba(27,24,21,0.92)] backdrop-blur'>
				<div className='mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10'>
					<a
						href='#top'
						className='font-display flex items-center gap-3 text-2xl font-black tracking-[0.04em]'>
						<span className='h-2.5 w-2.5 rotate-45 bg-[var(--amber)]' />
						TCARNEIRO
					</a>
					<nav className='hidden items-center gap-8 text-sm font-semibold uppercase tracking-[0.03em] text-[var(--limestone-dim)] md:flex'>
						<a
							href='#servicos'
							className='transition hover:text-[var(--amber)]'>
							{t.nav.services}
						</a>
						<a
							href='#frota'
							className='transition hover:text-[var(--amber)]'>
							{t.nav.fleet}
						</a>
						<a
							href='#como-funciona'
							className='transition hover:text-[var(--amber)]'>
							{t.nav.process}
						</a>
						<a
							href='#cobertura'
							className='transition hover:text-[var(--amber)]'>
							{t.nav.coverage}
						</a>
						<a
							href='#contacto'
							className='transition hover:text-[var(--amber)]'>
							{t.nav.contact}
						</a>
					</nav>
					<div className='hidden items-center gap-2 sm:flex'>
						<Link
							href='/pt'
							className={`rounded-sm px-2 py-1 text-xs font-semibold uppercase tracking-[0.03em] ${locale === 'pt' ? 'bg-[var(--amber)] text-[var(--graphite)]' : 'text-[var(--limestone-dim)] hover:text-[var(--amber)]'}`}>
							PT
						</Link>
						<Link
							href='/en'
							className={`rounded-sm px-2 py-1 text-xs font-semibold uppercase tracking-[0.03em] ${locale === 'en' ? 'bg-[var(--amber)] text-[var(--graphite)]' : 'text-[var(--limestone-dim)] hover:text-[var(--amber)]'}`}>
							EN
						</Link>
						<Link
							href='/es'
							className={`rounded-sm px-2 py-1 text-xs font-semibold uppercase tracking-[0.03em] ${locale === 'es' ? 'bg-[var(--amber)] text-[var(--graphite)]' : 'text-[var(--limestone-dim)] hover:text-[var(--amber)]'}`}>
							ES
						</Link>
					</div>
					<a
						href='#orcamento'
						className='hidden rounded-sm bg-[var(--amber)] px-5 py-3 text-sm font-bold uppercase tracking-[0.04em] text-[var(--graphite)] transition hover:bg-[var(--limestone)] sm:block'>
						{t.nav.cta}
					</a>
				</div>
			</header>

			<main id='top'>
				<section className='relative overflow-hidden bg-[var(--graphite)] py-10 sm:py-14 lg:py-18'>
					<div className='absolute inset-0 bg-[radial-gradient(ellipse_900px_500px_at_80%_0%,rgba(232,163,61,0.10),transparent_60%)]' />
					<div className='absolute inset-0 opacity-40 [background-image:repeating-linear-gradient(115deg,transparent_0_78px,rgba(244,238,225,0.025)_78px_80px),repeating-linear-gradient(25deg,transparent_0_78px,rgba(244,238,225,0.02)_78px_80px)]' />
					<div className='absolute inset-0 z-0'>
						<Image
							src='/hero.jpg'
							alt='Frota TCarneiro — máquinas prontas para obra no Algarve'
							fill
							priority
							className='object-cover object-center opacity-30'
						/>
					</div>
					<div className='relative z-10 mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10'>
						<div>
							<div className='mb-7 inline-flex items-center gap-2 rounded-full border border-[rgba(232,163,61,0.35)] bg-[rgba(232,163,61,0.12)] px-4 py-2 text-[12.5px] font-semibold uppercase tracking-[0.03em] text-[var(--amber)]'>
								<span className='h-2.5 w-2.5 animate-pulse rounded-full bg-[var(--amber)]' />
								{t.hero.badge}
							</div>
							<h1 className='font-display max-w-4xl text-5xl font-black leading-[0.95] sm:text-6xl lg:text-[5.8rem]'>
								{t.hero.title}
							</h1>
							<p className='mt-7 max-w-xl text-lg leading-8 text-[var(--limestone-dim)]'>
								{t.hero.description}
							</p>
							<div className='mt-9 flex flex-wrap gap-3'>
								<a
									href='tel:+351912345678'
									className='inline-flex items-center gap-2 rounded-sm bg-[var(--amber)] px-7 py-4 text-sm font-bold uppercase tracking-[0.03em] text-[var(--graphite)] transition hover:-translate-y-0.5 hover:bg-[var(--limestone)]'>
									{t.hero.primary}
								</a>
								<a
									href='#contacto'
									className='inline-flex items-center gap-2 rounded-sm border border-white/10 px-7 py-4 text-sm font-bold uppercase tracking-[0.03em] text-[var(--limestone)] transition hover:border-[var(--amber)] hover:bg-[rgba(232,163,61,0.06)]'>
									{t.hero.secondary}
								</a>
							</div>
						</div>
						{/* <div className='flex items-center justify-center lg:justify-end'>
							<div className='relative hidden w-full max-w-[560px] rounded-md border border-white/15 bg-[rgba(27,24,21,0.7)] p-3 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.55)] lg:block'>
								<div className='relative h-[420px] overflow-hidden rounded-sm'>
									<Image
										src='/hero.jpg'
										alt='Frota TCarneiro — máquinas prontas para obra no Algarve'
										fill
										priority
										className='object-cover object-center'
									/>
								</div>
								<div className='absolute bottom-6 left-6 z-10 rounded-sm border border-white/20 bg-[rgba(27,24,21,0.7)] px-3 py-2 text-[12.5px] font-semibold uppercase tracking-[0.03em] text-[var(--amber)] backdrop-blur'>
									<span className='mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[var(--amber)]' />
									{t.hero.tag}
								</div>
							</div>
						</div> */}
					</div>
				</section>

				<div className='h-[90px] bg-[var(--graphite)]'>
					<svg
						viewBox='0 0 1200 90'
						preserveAspectRatio='none'
						className='h-full w-full'>
						<polygon
							points='0,90 1200,90 1200,20 900,70 640,10 360,60 120,15 0,55'
							fill='#F4EEE1'
						/>
					</svg>
				</div>

				<section className='bg-[var(--limestone)] py-16 text-[var(--graphite)]'>
					<div className='mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-4 lg:px-10'>
						{t.stats.map((stat) => (
							<div key={stat.label}>
								<h3 className='font-display text-5xl font-black text-[var(--clay)]'>
									{stat.value}
								</h3>
								<p className='mt-2 text-[13px] font-semibold uppercase tracking-[0.03em] text-[rgba(27,24,21,0.75)]'>
									{stat.label}
								</p>
							</div>
						))}
					</div>
				</section>

				<section id='servicos' className='bg-[var(--graphite-2)] py-24'>
					<div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-10'>
						<div className='mb-10 max-w-3xl'>
							<div className='eyebrow'>
								{t.sections.eyebrowServices}
							</div>
							<h2 className='font-display text-4xl font-bold sm:text-5xl'>
								{t.sections.servicesTitle}
							</h2>
							<p className='mt-4 text-lg leading-8 text-[var(--limestone-dim)]'>
								{t.sections.servicesLead}
							</p>
						</div>
						<div className='mt-12 grid gap-px rounded-sm border border-white/10 bg-white/10 md:grid-cols-2 xl:grid-cols-3'>
							{t.services.map((service, index) => (
								<article
									key={service.title}
									className='bg-[var(--graphite-2)] p-8 transition hover:bg-[var(--graphite)]'>
									<div className='text-sm font-black uppercase tracking-[0.05em] text-[var(--clay)]'>
										{String(index + 1).padStart(2, '0')}
									</div>
									<h3 className='mt-3 text-2xl font-semibold text-[var(--limestone)]'>
										{service.title}
									</h3>
									<p className='mt-3 text-[15px] leading-7 text-[var(--limestone-dim)]'>
										{service.description}
									</p>
								</article>
							))}
						</div>
					</div>
				</section>

				<section id='frota' className='py-24'>
					<div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-10'>
						<div className='max-w-3xl'>
							<div className='eyebrow'>
								{t.sections.eyebrowFleet}
							</div>
							<h2 className='font-display text-4xl font-bold sm:text-5xl'>
								{t.sections.fleetTitle}
							</h2>
							<p className='mt-4 text-lg leading-8 text-[var(--limestone-dim)]'>
								{t.sections.fleetLead}
							</p>
						</div>
						<div className='mt-12 grid gap-6 md:grid-cols-3'>
							{t.fleet.map((machine) => (
								<article
									key={machine.title}
									className='overflow-hidden rounded-sm border border-white/10 bg-[rgba(255,255,255,0.03)] transition hover:-translate-y-1 hover:border-[var(--amber)]'>
									<div className='flex h-44 items-center justify-center bg-gradient-to-br from-[var(--steel)] to-[var(--graphite-2)]'>
										<Image
											src='/excavator.png'
											alt={machine.title}
											width={400}
											height={200}
										/>
									</div>
									<div className='p-6'>
										<h3 className='font-display text-2xl font-semibold'>
											{machine.title}
										</h3>
										<p className='mt-3 text-[15px] leading-7 text-[var(--limestone-dim)]'>
											{machine.blurb}
										</p>
										<div className='mt-4 flex flex-wrap gap-2'>
											{machine.specs.map((spec) => (
												<span
													key={spec}
													className='rounded-full border border-[rgba(232,163,61,0.3)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.03em] text-[var(--amber)]'>
													{spec}
												</span>
											))}
										</div>
									</div>
								</article>
							))}
						</div>
					</div>
				</section>

				<section
					id='como-funciona'
					className='bg-[var(--graphite-2)] py-24'>
					<div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-10'>
						<div className='max-w-3xl'>
							<div className='eyebrow'>
								{t.sections.eyebrowProcess}
							</div>
							<h2 className='font-display text-4xl font-bold sm:text-5xl'>
								{t.sections.processTitle}
							</h2>
						</div>
						<div className='mt-12 grid gap-10 md:grid-cols-4'>
							{t.steps.map((step, index) => (
								<div
									key={step.title}
									className='relative md:pr-6'>
									{index < t.steps.length - 1 ? (
										<div className='absolute right-0 top-4 hidden h-[calc(100%-1rem)] w-px bg-white/10 md:block' />
									) : null}
									<div className='font-display text-4xl font-black text-[var(--clay)]'>
										0{index + 1}
									</div>
									<h3 className='mt-3 text-xl font-semibold text-[var(--limestone)]'>
										{step.title}
									</h3>
									<p className='mt-2 text-[15px] leading-7 text-[var(--limestone-dim)]'>
										{step.description}
									</p>
								</div>
							))}
						</div>
					</div>
				</section>

				<section className='py-24'>
					<div className='mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10'>
						<div>
							<div className='eyebrow'>
								{t.sections.eyebrowWhy}
							</div>
							<h2 className='font-display text-4xl font-bold sm:text-5xl'>
								{t.sections.whyTitle}
							</h2>
							<div className='mt-8 space-y-6'>
								{t.whyItems.map((item) => (
									<div
										key={item.title}
										className='flex gap-4'>
										<div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[rgba(232,163,61,0.3)] bg-[rgba(232,163,61,0.12)] text-lg text-[var(--amber)]'>
											✓
										</div>
										<div>
											<h4 className='text-lg font-semibold text-[var(--limestone)]'>
												{item.title}
											</h4>
											<p className='mt-1 text-[15px] leading-7 text-[var(--limestone-dim)]'>
												{item.description}
											</p>
										</div>
									</div>
								))}
							</div>
						</div>
						<div className='flex min-h-[420px] items-center justify-center rounded-sm '>
							<Image
								src='/thiago.jpg'
								alt='Thiago Carneiro, operador e proprietário da TCarneiro'
								width={2000}
								height={200}
								className='object-fit'
							/>
						</div>
					</div>
				</section>

				<section
					id='cobertura'
					className='bg-[var(--graphite-2)] py-24'>
					<div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-10'>
						<div className='max-w-3xl'>
							<div className='eyebrow'>
								{t.sections.eyebrowCoverage}
							</div>
							<h2 className='font-display text-4xl font-bold sm:text-5xl'>
								{t.sections.coverageTitle}
							</h2>
							<p className='mt-4 text-lg leading-8 text-[var(--limestone-dim)]'>
								{t.sections.coverageLead}
							</p>
						</div>
						<div className='mt-10 flex flex-wrap gap-3'>
							{t.coverage.map((zone, index) => (
								<span
									key={zone}
									className={`rounded-full border px-4 py-2 text-sm font-semibold ${index === 0 ? 'border-[var(--amber)] text-[var(--amber)]' : 'border-white/10 text-[var(--limestone-dim)]'}`}>
									{zone}
								</span>
							))}
						</div>
					</div>
				</section>

				<section className='py-24'>
					<div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-10'>
						<div className='max-w-3xl'>
							<div className='eyebrow'>
								{t.sections.eyebrowTestimonials}
							</div>
							<h2 className='font-display text-4xl font-bold sm:text-5xl'>
								{t.sections.testimonialsTitle}
							</h2>
						</div>
						<div className='mt-12 grid gap-6 lg:grid-cols-3'>
							{t.testimonials.map((testimonial) => (
								<article
									key={testimonial.name}
									className='rounded-sm border border-white/10 bg-[rgba(255,255,255,0.03)] p-8'>
									<div className='text-[var(--amber)] tracking-[0.2em]'>
										★★★★★
									</div>
									<p className='mt-4 text-[15px] leading-7 text-[var(--limestone-dim)]'>
										“{testimonial.quote}”
									</p>
									<div className='mt-6 font-semibold text-[var(--limestone)]'>
										{testimonial.name}
										<span className='mt-1 block text-sm font-normal text-[var(--limestone-dim)]'>
											{testimonial.role}
										</span>
									</div>
								</article>
							))}
						</div>
					</div>
				</section>

				<section
					id='contacto'
					className='bg-[linear-gradient(120deg,var(--clay),#8a3c1f)] py-24 text-center'>
					<div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-10'>
						<h2 className='font-display mx-auto max-w-3xl text-4xl font-black sm:text-5xl'>
							{t.sections.contactTitle}
						</h2>
						<p className='mx-auto mt-4 max-w-xl text-lg leading-8 text-[rgba(244,238,225,0.9)]'>
							{t.sections.contactLead}
						</p>
						<div className='mt-8 flex flex-wrap justify-center gap-4'>
							<a
								href='tel:+351912345678'
								className='inline-flex items-center gap-2 rounded-sm bg-[var(--limestone)] px-7 py-4 text-sm font-bold uppercase tracking-[0.03em] text-[var(--graphite)] transition hover:-translate-y-0.5'>
								{t.sections.contactPhone}
							</a>
							<a
								href='https://wa.me/351912345678'
								target='_blank'
								rel='noreferrer'
								className='inline-flex items-center gap-2 rounded-sm border border-[rgba(244,238,225,0.5)] px-7 py-4 text-sm font-bold uppercase tracking-[0.03em] text-[var(--limestone)] transition hover:bg-[rgba(244,238,225,0.1)]'>
								{t.sections.contactWhatsapp}
							</a>
						</div>
					</div>
				</section>
				<section
					id='orcamento'
					className='mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10'>
					<div className='rounded-sm border border-white/10 bg-[rgba(255,255,255,0.03)] p-8'>
						<div className='max-w-2xl'>
							<div className='eyebrow'>
								{t.sections.eyebrowForm}
							</div>
							<h2 className='font-display text-3xl font-bold sm:text-4xl'>
								{t.form.title}
							</h2>
							<p className='mt-3 text-[15px] leading-8 text-[var(--limestone-dim)]'>
								{t.form.lead}
							</p>
						</div>
						<form
							onSubmit={handleSubmit(onSubmit)}
							className='mt-8 grid gap-5 md:grid-cols-2'>
							<div>
								<label
									htmlFor='name'
									className='text-sm font-semibold uppercase tracking-[0.03em] text-[var(--limestone-dim)]'>
									{t.form.name}
								</label>
								<input
									id='name'
									{...register('name')}
									className='mt-2 w-full rounded-sm border border-white/10 bg-[rgba(27,24,21,0.8)] px-4 py-3 text-[var(--limestone)] outline-none ring-0 focus:border-[var(--amber)]'
								/>
								{errors.name ? (
									<p className='mt-2 text-sm text-[var(--amber)]'>
										{errors.name.message}
									</p>
								) : null}
							</div>
							<div>
								<label
									htmlFor='phone'
									className='text-sm font-semibold uppercase tracking-[0.03em] text-[var(--limestone-dim)]'>
									{t.form.phone}
								</label>
								<input
									id='phone'
									{...register('phone')}
									className='mt-2 w-full rounded-sm border border-white/10 bg-[rgba(27,24,21,0.8)] px-4 py-3 text-[var(--limestone)] outline-none ring-0 focus:border-[var(--amber)]'
								/>
								{errors.phone ? (
									<p className='mt-2 text-sm text-[var(--amber)]'>
										{errors.phone.message}
									</p>
								) : null}
							</div>
							<div>
								<label
									htmlFor='email'
									className='text-sm font-semibold uppercase tracking-[0.03em] text-[var(--limestone-dim)]'>
									{t.form.email}
								</label>
								<input
									id='email'
									type='email'
									{...register('email')}
									className='mt-2 w-full rounded-sm border border-white/10 bg-[rgba(27,24,21,0.8)] px-4 py-3 text-[var(--limestone)] outline-none ring-0 focus:border-[var(--amber)]'
								/>
								{errors.email ? (
									<p className='mt-2 text-sm text-[var(--amber)]'>
										{errors.email.message}
									</p>
								) : null}
							</div>
							<div>
								<label
									htmlFor='service'
									className='text-sm font-semibold uppercase tracking-[0.03em] text-[var(--limestone-dim)]'>
									{t.form.service}
								</label>
								<select
									id='service'
									{...register('service')}
									className='mt-2 w-full rounded-sm border border-white/10 bg-[rgba(27,24,21,0.8)] px-4 py-3 text-[var(--limestone)] outline-none focus:border-[var(--amber)]'>
									<option value=''>Selecione</option>
									<option value='escavacao'>Escavação</option>
									<option value='demolicao'>Demolição</option>
									<option value='valas'>
										Valas e infraestruturas
									</option>
									<option value='aluguer'>
										Aluguer de máquinas
									</option>
								</select>
								{errors.service ? (
									<p className='mt-2 text-sm text-[var(--amber)]'>
										{errors.service.message}
									</p>
								) : null}
							</div>
							<div className='md:col-span-2'>
								<label
									htmlFor='details'
									className='text-sm font-semibold uppercase tracking-[0.03em] text-[var(--limestone-dim)]'>
									{t.form.details}
								</label>
								<textarea
									id='details'
									rows={5}
									{...register('details')}
									className='mt-2 w-full rounded-sm border border-white/10 bg-[rgba(27,24,21,0.8)] px-4 py-3 text-[var(--limestone)] outline-none focus:border-[var(--amber)]'
								/>
								{errors.details ? (
									<p className='mt-2 text-sm text-[var(--amber)]'>
										{errors.details.message}
									</p>
								) : null}
							</div>
							<div className='md:col-span-2 flex flex-wrap items-center justify-between gap-4'>
								<p className='text-sm text-[var(--limestone-dim)]'>
									{submitted
										? t.form.success
										: t.form.privacy}
								</p>
								<button
									type='submit'
									disabled={isSubmitting}
									className='rounded-sm bg-[var(--amber)] px-6 py-3 text-sm font-bold uppercase tracking-[0.03em] text-[var(--graphite)] transition hover:bg-[var(--limestone)] disabled:cursor-not-allowed disabled:opacity-70'>
									{isSubmitting
										? t.form.submitting
										: t.form.submit}
								</button>
							</div>
						</form>
					</div>
				</section>
				<section className='border-t border-white/10 bg-[var(--graphite)] py-12'>
					<div className='mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-10'>
						<div>
							<div className='font-display mb-4 flex items-center gap-3 text-2xl font-black tracking-[0.04em]'>
								<span className='h-2.5 w-2.5 rotate-45 bg-[var(--amber)]' />
								TCARNEIRO
							</div>
							<p className='max-w-sm text-[15px] leading-8 text-[var(--limestone-dim)]'>
								{t.footer.intro}
							</p>
						</div>
						<div>
							<h4 className='mb-4 text-sm font-bold uppercase tracking-[0.05em] text-[var(--amber)]'>
								Contacto
							</h4>
							<p className='text-[15px] leading-8 text-[var(--limestone-dim)]'>
								<a
									href='tel:+351912345678'
									className='transition hover:text-[var(--amber)]'>
									+351 912 345 678
								</a>
							</p>
							<p className='text-[15px] leading-8 text-[var(--limestone-dim)]'>
								<a
									href='mailto:geral@tcarneiro.pt'
									className='transition hover:text-[var(--amber)]'>
									geral@tcarneiro.pt
								</a>
							</p>
							<p className='text-[15px] leading-8 text-[var(--limestone-dim)]'>
								{t.footer.location}
							</p>
						</div>
						<div>
							<h4 className='mb-4 text-sm font-bold uppercase tracking-[0.05em] text-[var(--amber)]'>
								{t.footer.navigation}
							</h4>
							<p className='text-[15px] leading-8 text-[var(--limestone-dim)]'>
								<a
									href='#servicos'
									className='transition hover:text-[var(--amber)]'>
									{t.nav.services}
								</a>
							</p>
							<p className='text-[15px] leading-8 text-[var(--limestone-dim)]'>
								<a
									href='#frota'
									className='transition hover:text-[var(--amber)]'>
									Frota
								</a>
							</p>
							<p className='text-[15px] leading-8 text-[var(--limestone-dim)]'>
								<a
									href='#como-funciona'
									className='transition hover:text-[var(--amber)]'>
									Como Funciona
								</a>
							</p>
							<p className='text-[15px] leading-8 text-[var(--limestone-dim)]'>
								<a
									href='#cobertura'
									className='transition hover:text-[var(--amber)]'>
									Zona de Cobertura
								</a>
							</p>
						</div>
					</div>
					<div className='mx-auto mt-8 flex max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 pt-6 text-sm text-[var(--limestone-dim)] sm:px-8 lg:px-10'>
						<span>{t.footer.rights}</span>
						<span>{t.footer.vat}</span>
					</div>
				</section>
			</main>

			<a
				href='https://wa.me/351912345678'
				target='_blank'
				rel='noreferrer'
				className='fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition hover:scale-105'
				aria-label='WhatsApp'>
				<svg width='28' height='28' viewBox='0 0 24 24' fill='white'>
					<path d='M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21h.004c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm5.8 14.02c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.11.11-1.79-.11-.41-.13-.94-.31-1.62-.6-2.85-1.23-4.71-4.1-4.85-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.08.99-2.36c.26-.28.56-.35.75-.35.19 0 .38 0 .54.01.17.01.41-.06.64.49.24.57.81 1.97.88 2.12.07.14.12.31.02.5-.09.19-.14.31-.28.47-.14.17-.29.37-.42.5-.14.14-.28.29-.12.56.16.28.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.21 1.37.28.14.44.12.6-.07.17-.19.71-.83.9-1.11.19-.28.38-.24.64-.14.26.09 1.66.78 1.94.93.28.14.47.21.53.33.07.12.07.68-.17 1.36z' />
				</svg>
			</a>
		</div>
	);
}
