import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";

import imgDiagnost from '../assets/img/diagnost-dviglo.jpg';
import imgOilChange from '../assets/img/Заміна-моторної-оливи-768x426.jpg';
import imgBrakes from '../assets/img/galmivna-systema.webp';
import imgBattery from '../assets/img/1538072181_1537658954.jpg';
import imgSuspension from '../assets/img/vach.jpg';
import imgTires from '../assets/img/shinomontazh-i-balansirovka__faq.webp';
import imgBrakeFluid from '../assets/img/zamena-tormoznoy-zhidkosti-foto-1.jpg';
import imgConditioner from '../assets/img/aetozolnye-ochistitel-avto-konditsionerov_opt.jpg';
import imgPolish from '../assets/img/inx960x640.jpg';
import imgGlass from '../assets/img/steklo-far-1.jpg';

const servicesData = [
	{
		id: 1,
		title: "Діагностика двигуна",
		imgSrc: imgDiagnost,
		imgAlt: "Діагностика двигуна",
		flipTitle: "Повна діагностика",
		flipText: "Використовуємо найсучасніше обладнання для точної діагностики.",
		details: [
			"Тип послуги: повна комп’ютерна діагностика",
			"Час виконання: 1–2 години",
			"Ціна: 800 грн",
			"Гарантія: 6 місяців",
			"Додаткові переваги: детальний звіт з рекомендаціями",
		]
	},
	{
		id: 2,
		title: "Заміна моторної оливи",
		imgSrc: imgOilChange,
		imgAlt: "Заміна моторної оливи",
		flipTitle: "Швидко та якісно",
		flipText: "Оригінальні оливи та фільтри.",
		details: [
			"Тип послуги: заміна моторної оливи та фільтра",
			"Час виконання: 30–45 хв",
			"Ціна: від 400 грн",
			"Гарантія: 3 місяці",
			"Додаткові переваги: використання оригінальних масел",
		]
	},
	{
		id: 3,
		title: "Ремонт гальмівної системи",
		imgSrc: imgBrakes,
		imgAlt: "Ремонт гальмівної системи",
		flipTitle: "Ваша безпека",
		flipText: "Тільки сертифіковані запчастини.",
		details: [
			"Тип послуги: заміна колодок та дисків",
			"Час виконання: 1–2 години",
			"Ціна: від 600 грн",
			"Гарантія: 12 місяців",
			"Додаткові переваги: перевірка всіх елементів гальм",
		]
	},
	{
		id: 4,
		title: "Заміна акумулятора",
		imgSrc: imgBattery,
		imgAlt: "Заміна акумулятора",
		flipTitle: "Надійний запуск",
		flipText: "Підбір та установка.",
		details: [
			"Тип послуги: підбір та установка нового акумулятора",
			"Час виконання: 15–30 хв",
			"Ціна: від 1200 грн",
			"Гарантія: 12 місяців",
			"Додаткові переваги: безкоштовна перевірка електросистеми",
		]
	},
	{
		id: 5,
		title: "Ремонт підвіски",
		imgSrc: imgSuspension,
		imgAlt: "Ремонт підвіски",
		flipTitle: "Комфорт у русі",
		flipText: "Діагностика та заміна.",
		details: [
			"Тип послуги: заміна амортизаторів, стійок та пружин",
			"Час виконання: 2–3 години",
			"Ціна: від 1500 грн",
			"Гарантія: 12 місяців",
			"Додаткові переваги: тест-драйв після ремонту",
		]
	},
	{
		id: 6,
		title: "Шиномонтаж та балансування",
		imgSrc: imgTires,
		imgAlt: "Шиномонтаж",
		flipTitle: "Сезонна заміна",
		flipText: "Швидко та професійно.",
		details: [
			"Тип послуги: монтаж/демонтаж коліс та балансування",
			"Час виконання: 30–60 хв",
			"Ціна: від 300 грн",
			"Гарантія: 6 місяців",
			"Додаткові переваги: зберігання шин на сезон",
		]
	},
	{
		id: 7,
		title: "Заміна гальмівної рідини",
		imgSrc: imgBrakeFluid,
		imgAlt: "Заміна гальмівної рідини",
		flipTitle: "Важливо для безпеки",
		flipText: "Повна заміна рідини.",
		details: [
			"Тип послуги: повна заміна рідини у гальмівній системі",
			"Час виконання: 45 хв – 1 год",
			"Ціна: від 350 грн",
			"Гарантія: 6 місяців",
			"Додаткові переваги: перевірка гальмівного контуру",
		]
	},
	{
		id: 8,
		title: "Чистка кондиціонера",
		imgSrc: imgConditioner,
		imgAlt: "Чистка кондиціонера",
		flipTitle: "Свіже повітря",
		flipText: "Дезінфекція та заправка.",
		details: [
			"Тип послуги: професійна дезінфекція та заправка кондиціонера",
			"Час виконання: 1–1.5 години",
			"Ціна: від 500 грн",
			"Гарантія: 3 місяці",
			"Додаткові переваги: освіження салону",
		]
	},
	{
		id: 9,
		title: "Полірування кузова",
		imgSrc: imgPolish,
		imgAlt: "Полірування кузова",
		flipTitle: "Як нова",
		flipText: "Відновлення блиску.",
		details: [
			"Тип послуги: комплексне полірування та захисне покриття",
			"Час виконання: 2–4 години",
			"Ціна: від 1000 грн",
			"Гарантія: 12 місяців",
			"Додаткові переваги: покращення зовнішнього вигляду",
		]
	},
	{
		id: 10,
		title: "Заміна скла і фар",
		imgSrc: imgGlass,
		imgAlt: "Заміна скла і фар",
		flipTitle: "Чистий погляд",
		flipText: "Заміна та налаштування.",
		details: [
			"Тип послуги: заміна фар, ліхтарів, склопакетів",
			"Час виконання: 1–2 години",
			"Ціна: від 800 грн",
			"Гарантія: 6 місяців",
			"Додаткові переваги: перевірка освітлення автомобіля",
		]
	},
];

const ServiceCard = ({ service }: { service: typeof servicesData[0] }) => {
	const [isFlipped, setIsFlipped] = useState(false);

	return (
		<li className="bg-white border border-gray-200 rounded-lg shadow-md p-4 flex flex-col justify-between hover:translate-y-[1.5vh]">
			<div>
				<div
					className="w-full h-48 [perspective:1000px] mb-4 group"
					onMouseEnter={() => setIsFlipped(true)}
					onMouseLeave={() => setIsFlipped(false)}
				>
					<div
						className={`relative w-full h-full [transform-style:preserve-3d] transition-transform duration-700 ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
					>
						<div className="absolute w-full h-full [backface-visibility:hidden]">
							<img src={service.imgSrc} alt={service.imgAlt} className="w-full h-48 object-cover rounded-md" />
						</div>
						<div className="absolute w-full h-48 bg-gray-100 p-4 rounded-md flex flex-col justify-center items-center text-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
							<h4 className="font-bold text-lg mb-2 text-gray-800">{service.flipTitle}</h4>
							<p className="text-gray-600">{service.flipText}</p>
						</div>
					</div>
				</div>
				<h2 className="text-xl font-semibold mb-2 text-gray-900">{service.title}</h2>
			</div>
			<Accordion type="single" collapsible className="w-full">
				<AccordionItem value={`item-${service.id}`}>
					<AccordionTrigger className="text-sky-600 hover:text-sky-700">Детальніше</AccordionTrigger>
					<AccordionContent>
						<ul className="list-disc pl-5 space-y-1 text-gray-700">
							{service.details.map((detail, index) => (
								<li key={index}>{detail}</li>
							))}
						</ul>
					</AccordionContent>
				</AccordionItem>
			</Accordion>
		</li>
	);
};


const CatalogPage = () => {
	return (
		<main className="px-4 py-8 pt-12 md:px-8">
			<h1 className="text-3xl font-bold mb-6">Каталог сервісів</h1>
			<ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{servicesData.map((service) => (
					<ServiceCard key={service.id} service={service} />
				))}
			</ul>

			<Link to="/" className="inline-block mt-8 text-sky-600 hover:underline">
				Повернутися на головну сторінку
			</Link>
		</main>
	)
}

export default CatalogPage;