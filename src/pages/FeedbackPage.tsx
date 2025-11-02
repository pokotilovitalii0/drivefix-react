import React, { useState } from 'react';

const FeedbackPage = () => {
	const [isTooltipVisible, setIsTooltipVisible] = useState(false);

	return (
		<main className="px-4 py-8 pt-12 md:px-8">
			<div className="mx-auto max-w-lg bg-gray-200 p-6 rounded-lg shadow-md">
				<h1 className="text-2xl font-bold mb-4 text-gray-800">Зворотній зв’язок</h1>

				<form action="#" method="post" className="flex flex-col gap-4">
					<fieldset className="flex flex-col gap-2 p-4 border border-gray-400 rounded-md">
						<legend className="px-2 font-medium text-gray-700">Персональна інформація</legend>

						<label htmlFor="fullname" className="text-sm font-medium text-gray-700">Прізвище та ім’я:</label>
						<input
							type="text"
							id="fullname"
							placeholder="Введіть ім'я"
							name="fullname"
							required
							className="p-2 rounded-md border border-gray-300 shadow-sm focus:ring-sky-500 focus:border-sky-500"
						/>

						<label htmlFor="email" className="text-sm font-medium text-gray-700">E-mail:</label>
						<input
							type="email"
							id="email"
							placeholder="Введіть пошту"
							name="email"
							required
							className="p-2 rounded-md border border-gray-300 shadow-sm focus:ring-sky-500 focus:border-sky-500"
						/>

						<label htmlFor="age" className="text-sm font-medium text-gray-700">Вік:</label>
						<input
							type="number"
							id="age"
							name="age"
							placeholder="Ваш вік"
							min={0}
							max={120}
							required
							className="p-2 rounded-md border border-gray-300 shadow-sm focus:ring-sky-500 focus:border-sky-500"
						/>
					</fieldset>

					<label htmlFor="purpose" className="text-sm font-medium text-gray-700">Мета зворотнього зв’язку:</label>
					<select id="purpose" name="purpose" required className="p-2 rounded-md border border-gray-300 shadow-sm focus:ring-sky-500 focus:border-sky-500">
						<option value="">Оберіть...</option>
						<option value="співпраця">Співпраця</option>
						<option value="скарга">Скарга</option>
						<option value="пропозиція">Пропозиція</option>
						<option value="помилка">Наявність помилки</option>
					</select>

					<label htmlFor="details" className="text-sm font-medium text-gray-700">Детально:</label>
					<div
						className="relative w-full"
						onMouseEnter={() => setIsTooltipVisible(true)}
						onMouseLeave={() => setIsTooltipVisible(false)}
					>
						<textarea
							id="details"
							name="details"
							maxLength={1000}
							placeholder="Опишіть ваше повідомлення..."
							className="w-full p-2 rounded-md border border-gray-300 shadow-sm focus:ring-sky-500 focus:border-sky-500"
							rows={4}
						></textarea>

						<span
							className={`
                                ${isTooltipVisible ? 'opacity-100 visible' : 'opacity-0 invisible'}
                                absolute z-10 w-[220px] 
                                bg-gray-800 text-white text-sm 
                                px-3 py-2 rounded-md shadow-lg 
                                transition-opacity duration-300
                                
                                /* Позиція для мобілок (знизу) */
                                top-full left-0 mt-2 w-full
                                
                                /* Позиція для десктопів (справа) */
                                md:w-[220px] md:top-1/2 md:left-full md:ml-2 md:-translate-y-1/2 md:mt-0
                            `}
						>
							Дякуючи Вам, ми стаємо кращі! Конкретизуйте мету звернення, будь ласка.
						</span>
					</div>

					<div className="flex items-center gap-2">
						<input type="checkbox" id="consent" name="consent" required className="rounded border-gray-300" />
						<label htmlFor="consent" className="text-sm text-gray-700">Я погоджуюся на обробку моєї інформації</label>
					</div>

					<button
						type="submit"
						className="p-3 bg-sky-600 text-white font-bold rounded-md hover:bg-sky-700 transition-colors shadow-sm"
					>
						Відправити
					</button>
				</form>
			</div>
		</main>
	)
}

export default FeedbackPage;