import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

const Layout = () => {
	return (
		<div className="max-w-[1040px] mx-auto bg-white min-h-screen flex flex-col">
			<Header />

			<div className="flex-grow">
				<Outlet />
			</div>

			<Footer />
		</div>
	)
}

export default Layout