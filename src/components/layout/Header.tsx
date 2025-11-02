import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAtom } from 'jotai';
import { isMobileMenuOpenAtom } from '../../store/uiAtoms';
import Logo from '@/assets/img/Logo.png';

import { Button } from '@/components/ui/button';
import {
	Sheet,
	SheetContent,
	SheetClose,
	SheetTrigger,
} from '@/components/ui/sheet';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
	Avatar,
	AvatarFallback,
} from '@/components/ui/avatar';
import { Menu } from 'lucide-react';

const Header = () => {
	const [isMenuOpen, setIsMenuOpen] = useAtom(isMobileMenuOpenAtom);
	const navigate = useNavigate();

	const goToProfile = () => navigate('/profile');
	const handleLogout = () => navigate('/exit');

	return (
		<header className="flex items-center justify-between px-6 py-4 bg-gray-200 text-gray-700">
			<Link to="/">
				<img
					className="h-16 w-auto"
					src={Logo}
					alt="Logo DriveFix Center"
				/>
			</Link>
			<nav className="hidden md:flex md:items-center md:gap-4">
				<Link
					to="/catalogs"
					className="bg-white px-4 py-2 rounded-full border-2 border-gray-200 text-gray-800 font-medium hover:bg-gray-100 hover:border-gray-400 transition-all"
				>
					Каталог сервісів
				</Link>
				<a
					href="#"
					className="bg-white px-4 py-2 rounded-full border-2 border-gray-200 text-gray-800 font-medium hover:bg-gray-100 hover:border-gray-400 transition-all"
				>
					Відгуки про сервіси
				</a>
				<Link
					to="/feedback"
					className="bg-white px-4 py-2 rounded-full border-2 border-gray-200 text-gray-800 font-medium hover:bg-gray-100 hover:border-gray-400 transition-all"
				>
					Зворотній зв'язок
				</Link>
			</nav>
			<div className="flex items-center gap-4">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Avatar className="cursor-pointer">
							<AvatarFallback className="bg-white border-2 border-gray-200">
								<svg
									className="w-6 h-6 text-gray-700"
									viewBox="0 0 24 24"
									fill="currentColor"
								>
									<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-3.31 0-10 1.67-10 5v1h20v-1c0-3.33-6.69-5-10-5z" />
								</svg>
							</AvatarFallback>
						</Avatar>
					</DropdownMenuTrigger>
					<DropdownMenuContent>
						<DropdownMenuItem onClick={goToProfile}>
							Мій профіль
						</DropdownMenuItem>
						<DropdownMenuItem onClick={handleLogout}>
							Вийти
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
				<div className="md:hidden">
					<Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
						<SheetTrigger asChild>
							<Button variant="ghost" size="icon" aria-label="Toggle menu">
								<Menu className="h-6 w-6" />
							</Button>
						</SheetTrigger>
						<SheetContent side="right" className="bg-gray-200">
							<nav className="flex flex-col gap-6 mt-10">
								<SheetClose asChild>
									<Link to="/catalogs" className="bg-white px-4 py-2 rounded-full border-2 border-gray-200 text-gray-800 font-medium hover:bg-gray-100 transition-all text-center">
										Каталог сервісів
									</Link>
								</SheetClose>
								<SheetClose asChild>
									<a href="#" className="bg-white px-4 py-2 rounded-full border-2 border-gray-200 text-gray-800 font-medium hover:bg-gray-100 transition-all text-center">
										Відгуки про сервіси
									</a>
								</SheetClose>
								<SheetClose asChild>
									<Link to="/feedback" className="bg-white px-4 py-2 rounded-full border-2 border-gray-200 text-gray-800 font-medium hover:bg-gray-100 transition-all text-center">
										Зворотній зв'язок
									</Link>
								</SheetClose>
							</nav>
						</SheetContent>
					</Sheet>
				</div>
			</div>
		</header>
	);
};

export default Header;