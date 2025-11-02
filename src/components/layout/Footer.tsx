import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
	return (
		<footer className="mt-10 bg-gray-200 flex flex-col items-center p-6 text-gray-700">

			<div className="flex flex-wrap justify-around items-center w-full mb-4 gap-4">

				<div className="text-center md:text-left">
					<h3 className="text-lg font-bold">DriveFix Center</h3>
					<p className="text-sm">Професійний автосервіс та обслуговування</p>
				</div>
				<div
					className="text-center md:text-left text-sm transition-all duration-2000 ease-in-out hover:text-lg"
				>
					<p>вул. Центральна, 125, м. Київ, Україна, 02000</p>
					<p><a href="tel:+380441234567" className="hover:text-sky-600">+38 (044) 123-45-67</a></p>
					<p><a href="mailto:support@drivefix.com" className="hover:text-sky-600">support@drivefixcenter.com</a></p>
				</div>
			</div>
			<div className="flex gap-4 text-sm mb-4">
				<Link to="/privacy-policy" className="hover:text-sky-600">Політика конфіденційності</Link>
				<Link to="/terms" className="hover:text-sky-600">Умови використання</Link>
			</div>
			<div className="border-t border-gray-400 pt-4 w-full text-center text-xs">
				<p>© {new Date().getFullYear()} DriveFix Center. Всі права захищені.</p>
			</div>
		</footer>
	)
}

export default Footer;