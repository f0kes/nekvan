<script>
	const stats = [
		{ value: '140+', label: 'изделий в год', detail: 'каждая сварена вручную' },
		{ value: '21', label: 'день от эскиза до монтажа', detail: 'при собственном производстве' },
		{ value: '4,6 т', label: 'переработанного металла', detail: 'вернули в дело за 2025' }
	]

	const pieces = [
		{
			id: '01',
			name: 'Стол «Кромка»',
			subtitle: 'сталь + бетон',
			description: 'Массивная бетонная плита и сварная рама с открытым швом. Встроенные каналы выводят питание прямо в плоскость стола.',
			metrics: ['220 × 90 × 74 см', 'порошок RAL 7021', 'вес 118 кг'],
			tags: ['лист 6 мм', 'бетон GRC', 'скрытая проводка']
		},
		{
			id: '02',
			name: 'Скамья «Плазма»',
			subtitle: 'термоясень + сварные ножи',
			description: 'Деревянное полотно закреплено на холоднокатаных ласточках. Шлифованный металл отражает свет и подчеркивает текстуру древесины.',
			metrics: ['180 × 38 × 45 см', 'сатин 240 grit', 'опоры из трубы 60 × 20'],
			tags: ['термоясень', 'лазерная резка', 'микрофаски']
		},
		{
			id: '03',
			name: 'Шкаф «Шов»',
			subtitle: 'листовой металл',
			description: 'Модульные секции собираются на наружных заклёпках. Фасады на петлях-пивотах открываются на 180°.',
			metrics: ['240 × 120 × 48 см', 'порошок RAL 9006', '8 секций'],
			tags: ['перфорация', 'модульность', 'заклёпки']
		}
	]

	const process = [
		{ title: 'Диагностика пространства', detail: 'Замеряем и сканируем помещение, считываем инженерные ограничения.', timing: 'Дни 0–2' },
		{ title: 'Эскиз и 3D-прогон', detail: 'Прорабатываем профиль, толщины, точки нагрузки. Клиент получает PDF-книгу.', timing: 'Дни 3–6' },
		{ title: 'Цех и патина', detail: 'Сварка в два прохода, шлифовка, защитные покрытия, пробная сборка.', timing: 'Дни 7–18' },
		{ title: 'Доставка и монтаж', detail: 'Собственная логистика и команда сборщиков. Никаких сторонних подрядчиков.', timing: 'Дни 19–21' }
	]

	const materials = [
		{ title: 'Сталь и алюминий', value: 62 },
		{ title: 'Армированный бетон', value: 23 },
		{ title: 'Дуб / термоясень', value: 9 },
		{ title: 'Другие текстуры', value: 6 }
	]
</script>

<main class="relative min-h-screen overflow-hidden bg-concrete text-charcoal">
	<div class="noise-grid noise-grain pointer-events-none absolute inset-0 opacity-90"></div>
	<div class="relative z-10 flex flex-col gap-10 px-4 py-8 md:px-10 lg:px-16">
		<header class="border-2 border-charcoal bg-white/80 p-6 text-charcoal shadow-[16px_16px_0_0_#0d0d0c] md:p-10">
			<div class="flex flex-wrap items-center justify-between gap-4 text-[0.65rem] font-mono uppercase tracking-[0.45em] text-steel">
				<span>nekvan fabrication</span>
				<span>Москва → Мир</span>
			</div>
			<div class="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end">
				<div class="max-w-3xl space-y-4">
					<p class="text-xs font-mono uppercase tracking-[0.5em] text-steel">брутальная мебель / металл + бетон</p>
					<h1 class="text-4xl font-semibold uppercase leading-tight tracking-tight sm:text-5xl lg:text-6xl">
						Мебель с промышленным характером. Мы варим архитектурные предметы, где металл остаётся честным и красивым.
					</h1>
					<p class="text-lg text-steel/90 sm:text-xl">
						Короткий производственный цикл, контроль каждого шва, кастом под пространство. Реальные материалы, никакого декора.
					</p>
				</div>
				<div class="flex w-full flex-col gap-3 text-sm font-semibold uppercase lg:w-64">
					<a
						href="https://nekvan.ru/catalog.pdf"
						target="_blank"
						rel="noreferrer"
						class="flex items-center justify-between border-2 border-charcoal bg-charcoal px-4 py-3 text-concrete transition hover:bg-white hover:text-charcoal"
					>
						<span>каталог 2026</span>
						<span class="font-mono text-xs">PDF</span>
					</a>
					<a
						href="#контакты"
						class="flex items-center justify-between border-2 border-charcoal bg-white px-4 py-3 text-charcoal transition hover:bg-charcoal hover:text-concrete"
					>
						<span>запросить расчёт</span>
						<span class="font-mono text-xs">24ч</span>
					</a>
				</div>
			</div>
			<div class="mt-8 grid gap-4 border-t border-dashed border-charcoal/40 pt-6 text-xs uppercase md:grid-cols-3">
				{#each stats as stat}
					<div class="flex flex-col gap-2 border border-charcoal/40 bg-white/70 p-4">
						<span class="text-3xl font-semibold">{stat.value}</span>
						<span class="font-mono tracking-[0.3em] text-steel">{stat.label}</span>
						<span class="text-[0.8rem] normal-case text-steel/80">{stat.detail}</span>
					</div>
				{/each}
			</div>
		</header>

		<section class="grid gap-8 lg:grid-cols-[3fr_2fr]">
			<div class="grid gap-6 md:grid-cols-2">
				{#each pieces as piece}
					<article class="border-2 border-charcoal bg-white/85 p-6 shadow-[10px_10px_0_0_#0d0d0c]">
						<div class="flex items-center justify-between text-[0.65rem] font-mono uppercase tracking-[0.5em] text-steel">
							<span>{piece.subtitle}</span>
							<span>#{piece.id}</span>
						</div>
						<h3 class="mt-4 text-2xl font-semibold uppercase">{piece.name}</h3>
						<p class="mt-3 text-steel/90">{piece.description}</p>
						<div class="mt-5 flex flex-wrap gap-2 text-[0.75rem] uppercase">
							{#each piece.tags as tag}
								<span class="border border-charcoal/40 px-2 py-1 font-mono tracking-[0.2em]">{tag}</span>
							{/each}
						</div>
						<div class="relative mt-6 aspect-[5/3] overflow-hidden border border-charcoal bg-gradient-to-tr from-charcoal via-gray-700 to-zinc-500">
							<span class="absolute bottom-3 right-3 bg-white/80 px-3 py-1 text-[0.7rem] font-mono uppercase tracking-[0.4em] text-charcoal">metal</span>
						</div>
						<ul class="mt-4 space-y-1 text-sm text-steel/90">
							{#each piece.metrics as spec}
								<li class="flex items-center justify-between border-b border-dotted border-charcoal/30 pb-1">
									<span>{spec}</span>
								</li>
							{/each}
						</ul>
					</article>
				{/each}
			</div>

			<div class="flex flex-col gap-6 border-2 border-charcoal bg-white/85 p-6 shadow-[10px_10px_0_0_#0d0d0c] lg:p-8">
				<div>
					<p class="text-xs font-mono uppercase tracking-[0.4em] text-steel">процесс</p>
					<h2 class="text-3xl font-semibold uppercase">Мы идём быстрыми циклами</h2>
				</div>
				<div class="space-y-4">
					{#each process as step}
						<div class="border border-charcoal/40 p-4">
							<div class="flex items-center justify-between text-[0.7rem] font-mono uppercase tracking-[0.3em] text-steel">
								<span>{step.timing}</span>
								<span>—</span>
							</div>
							<h3 class="mt-2 text-xl font-semibold uppercase">{step.title}</h3>
							<p class="text-sm text-steel/90">{step.detail}</p>
						</div>
					{/each}
				</div>
				<div class="border-t border-dashed border-charcoal/30 pt-5">
					<p class="text-xs font-mono uppercase tracking-[0.4em] text-steel">материалы, %</p>
					<div class="mt-3 space-y-3">
						{#each materials as mat}
							<div>
								<div class="flex items-center justify-between text-sm font-semibold uppercase">
									<span>{mat.title}</span>
									<span>{mat.value}%</span>
								</div>
								<div class="mt-2 h-3 border border-charcoal">
									<div class="h-full bg-charcoal" style={`width: ${mat.value}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>
			</div>
		</section>

		<section class="border-2 border-charcoal bg-white/80 p-6 shadow-[10px_10px_0_0_#0d0d0c]" id="контакты">
			<div class="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
				<div class="max-w-2xl space-y-4">
					<p class="text-xs font-mono uppercase tracking-[0.5em] text-steel">контакт</p>
					<h2 class="text-4xl font-semibold uppercase">Свяжитесь, пришлите чертёж или просто идею.</h2>
					<p class="text-lg text-steel/90">
						Мы можем подключиться на любом этапе: от первичного эскиза до адаптации существующего предмета под новые размеры.
					</p>
				</div>
				<div class="grid gap-4 text-sm uppercase md:grid-cols-2 lg:w-1/2">
					<div class="border border-charcoal/40 p-4">
						<p class="text-[0.65rem] font-mono tracking-[0.4em] text-steel">телефон</p>
						<a href="tel:+74952104511" class="text-2xl font-semibold">+7 495 210-45-11</a>
					</div>
					<div class="border border-charcoal/40 p-4">
						<p class="text-[0.65rem] font-mono tracking-[0.4em] text-steel">почта</p>
						<a href="mailto:forge@nekvan.ru" class="text-2xl font-semibold">forge@nekvan.ru</a>
					</div>
					<div class="border border-charcoal/40 p-4 md:col-span-2">
						<p class="text-[0.65rem] font-mono tracking-[0.4em] text-steel">адрес цеха</p>
						<p class="text-2xl font-semibold">Москва, ул. Электрозаводская 21</p>
						<p class="mt-2 text-sm normal-case text-steel/80">въезд с набережной, склад 4Б, ежедневно 10:00–20:00</p>
					</div>
				</div>
			</div>
		</section>
	</div>
</main>
