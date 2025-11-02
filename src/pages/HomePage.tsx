import React from 'react';

const HomePage = () => {
	return (
		<main className="grid grid-cols-1 md:grid-cols-2 gap-10 p-8">

			{/* Секція "Мета" */}
			<section className="bg-gray-50 p-6 rounded-lg shadow-md">
				<h2 className="text-2xl font-bold mb-4">🚗🔧 Мета створення сайту</h2>
				<p className="text-gray-700 leading-relaxed">
					Метою створення сайту <strong>DriveFix Center</strong> є забезпечення клієнтів
					швидким доступом до інформації про наші послуги, ціни та контакти, а також
					можливістю зручного запису на обслуговування автомобіля.
				</p>

				<h3 className="text-xl font-semibold mt-6 mb-3">Завдання для досягнення мети</h3>
				<ol className="list-decimal list-inside space-y-2 text-gray-700">
					<li>Надати повну та актуальну інформацію про послуги автосервісу.</li>
					<li>Забезпечити онлайн-запис на ремонт або обслуговування.</li>
					<li>Створити зручний інтерфейс для пошуку потрібних сервісів.</li>
					<li>Покращити комунікацію між клієнтами та майстрами сервісного центру.</li>
				</ol>
			</section>

			<section
				className="bg-gray-50 p-6 rounded-lg shadow-md transition-transform duration-300 hover:translate-y-[2vh]"
			>
				<h2 className="text-2xl font-bold mb-4">Загальна інформація про типи сервісів</h2>

				<div className="overflow-x-auto">
					<table className="w-full border-collapse min-w-[600px]">
						<thead>
							<tr>
								<th className="border border-gray-300 p-3 text-left bg-gray-200">Тип сервісу</th>
								<th className="border border-gray-300 p-3 text-left bg-gray-200">Опис</th>
								<th className="border border-gray-300 p-3 text-left bg-gray-200">Приклади робіт</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<td className="border border-gray-300 p-3">Технічне обслуговування</td>
								<td className="border border-gray-300 p-3">Регулярна перевірка стану автомобіля для запобігання поломкам.</td>
								<td className="border border-gray-300 p-3">Заміна масла, фільтрів, діагностика систем.</td>
							</tr>
							<tr>
								<td className="border border-gray-300 p-3">Ремонтні роботи</td>
								<td className="border border-gray-300 p-3">Відновлення справності вузлів та агрегатів авто.</td>
								<td className="border border-gray-300 p-3">Ремонт двигуна, гальмівної системи, ходової.</td>
							</tr>
							<tr>
								<td className="border border-gray-300 p-3">Кузовні та додаткові послуги</td>
								<td className="border border-gray-300 p-3">Роботи, пов’язані з відновленням зовнішнього вигляду та комфорту.</td>
								<td className="border border-gray-300 p-3">Фарбування, рихтування, встановлення сигналізації.</td>
							</tr>
						</tbody>
					</table>
				</div>
			</section>
		</main>
	)
}

export default HomePage;