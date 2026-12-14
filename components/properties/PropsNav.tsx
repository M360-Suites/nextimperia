"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import {
	emeraldOneBed,
	emeraldTwoBed,
	oakOneBedPlusStudy,
	oakOneBed,
	oakTwoBed,
	oakThreeBed,
	amet,
	aria,
	brooksideForestOne,
	oakRise,
	zephyrOneBed,
	zephyrTwoBed,
	zephyrThreeBed,
} from "@/utils/listings";

const PropsNav = () => {
	const [activeProperty, setActiveProperty] = useState("zephyr");

	// Combine listings by property type
	const emeraldListings = [...emeraldOneBed, ...emeraldTwoBed];
	const oakListings = [
		...oakOneBed,
		...oakOneBedPlusStudy,
		...oakTwoBed,
		...oakThreeBed,
	];

	const propertyInfo = {
		zephyr: {
			title: "Zephyr Westlands",
			description:
				"A city-resort community of two 32-storey towers opposite PrideInn Westlands, with three pools at three heights, a Sky Executive Lounge and a rooftop club. 1, 2 and 3 bedroom residences, presale now open.",
			listings: [...zephyrOneBed, ...zephyrTwoBed, ...zephyrThreeBed],
			color: "sky",
		},
		bf1: {
			title: "Forest One Residency",
			description:
				"Forest One Residency embodies a design philosophy centered on luxury, functionality, and distinction.",
			listings: brooksideForestOne,
			color: "teal",
		},
		oak: {
			title: "Oak West",
			description:
				"Oak West is a short walk from JW Marriott, GTC, the Sarit Centre and Westgate Mall and MP Shah hospital. It's also 15 mins drive from the Jomo Kenyatta International Airport, Nairobi.",
			listings: oakListings,
			color: "amber",
		},
		emerald: {
			title: "Emerald Springs",
			description:
				"Emerald consists of 1 and 2 bedroom apartments, having 2 blocks of 25 floors with each floor",
			listings: emeraldListings,
			color: "emerald",
		},
		aria: {
			title: "Aria Park",
			description:
				"A distinguished development discreetly nestled in the leafy suburbs of Karen, Nairobi. The address where sophistication effortlessly meets with the splendor of nature.",
			listings: aria,
			color: "indigo",
		},
		b1: {
			title: "Oak Rise",
			description:
				"Oak Rise offers premium living spaces with top-tier amenities in Westlands.",
			listings: oakRise,
			color: "cyan",
		},
		ame: {
			title: "Amethyst",
			description:
				"Luxury living at its finest with modern amenities and prime location.",
			listings: amet,
			color: "purple",
		},
	};

	const projectTabs = [
		{ key: "zephyr", label: "Zephyr" },
		{ key: "bf1", label: "Forest One (F.O.R)" },
		{ key: "b1", label: "Oak Rise" },
		{ key: "oak", label: "Oak West" },
		{ key: "emerald", label: "Emerald" },
		{ key: "aria", label: "Aria Park" },
		{ key: "ame", label: "Amethyst" },
	];

	const currentProperty =
		propertyInfo[activeProperty as keyof typeof propertyInfo];

	const getPropertyDisplayName = (propertyType: any) => {
		switch (propertyType) {
			case "zephyr":
				return "Zephyr";
			case "bf1":
				return "Forest One (F.O.R)";
			case "oak":
				return "Oak West";
			case "emerald":
				return "Emerald";
			case "aria":
				return "Aria Park";
			case "b1":
				return "Oak Rise";
			case "ame":
				return "Amethyst";
			default:
				return "Property";
		}
	};

	const getPropertyColorClasses = (
		propertyType: any,
		type = "bg",
	) => {
		switch (propertyType) {
			case "zephyr":
				return type === "bg" ? "bg-sky-600" : "text-sky-700";
			case "bf1":
				return type === "bg" ? "bg-teal-500" : "text-teal-600";
			case "oak":
				return type === "bg" ? "bg-amber-500" : "text-amber-600";
			case "emerald":
				return type === "bg" ? "bg-emerald-500" : "text-emerald-600";
			case "aria":
				return type === "bg" ? "bg-indigo-500" : "text-indigo-600";
			case "b1":
				return type === "bg" ? "bg-cyan-500" : "text-cyan-600";
			case "ame":
				return type === "bg" ? "bg-purple-500" : "text-purple-600";
			default:
				return type === "bg" ? "bg-gray-500" : "text-gray-600";
		}
	};

	const getGradientClasses = (propertyType: any) => {
		switch (propertyType) {
			case "zephyr":
				return "from-sky-600 to-blue-700";
			case "bf1":
				return "from-teal-500 to-teal-600";
			case "oak":
				return "from-amber-500 to-amber-600";
			case "emerald":
				return "from-emerald-500 to-emerald-600";
			case "aria":
				return "from-indigo-500 to-indigo-600";
			case "b1":
				return "from-cyan-500 to-cyan-600";
			case "ame":
				return "from-purple-500 to-purple-600";
			default:
				return "from-gray-500 to-gray-600";
		}
	};

	return (
		<div className='z-10 relative flex flex-col p-4 sm:p-6 md:p-8 lg:p-10 sm:px-6 md:px-12 lg:px-24 xl:px-48'>
			{/* Project tabs: wrap into chips on small screens, single row on desktop */}
			<div className='flex justify-center mb-6 sm:mb-8'>
				<div
					role='tablist'
					aria-label='Projects'
					className='flex flex-wrap justify-center gap-2 w-full max-w-5xl lg:flex-nowrap lg:gap-1 lg:bg-gray-100 lg:p-1 lg:rounded-lg'
				>
					{projectTabs.map((tab) => {
						const active = activeProperty === tab.key;
						return (
							<button
								key={tab.key}
								type='button'
								role='tab'
								aria-selected={active}
								onClick={() => setActiveProperty(tab.key)}
								className={`px-4 py-2.5 rounded-full border text-sm font-medium whitespace-nowrap transition-all duration-300 cursor-pointer touch-manipulation lg:flex-1 lg:rounded-md lg:border-0 lg:py-4 lg:text-base ${
									active
										? "bg-gray-900 border-gray-900 text-white shadow-md"
										: "bg-white border-gray-200 text-gray-600 hover:text-gray-800 hover:bg-gray-50 active:bg-gray-200 lg:bg-transparent"
								}`}
								style={{ WebkitTapHighlightColor: "transparent" }}
							>
								{tab.label}
							</button>
						);
					})}
				</div>
			</div>

			{/* Header Section */}
			<AnimatePresence mode='wait'>
				<motion.div
					key={activeProperty}
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: -20 }}
					transition={{ duration: 0.3 }}
					className='flex flex-col items-center text-center gap-2'
				>
					<span className='text-xl sm:text-2xl font-semibold'>
						{currentProperty.title}
					</span>
					<p className='text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl'>
						{currentProperty.description}
					</p>
				</motion.div>
			</AnimatePresence>

			{/* Listings Grid */}
			<AnimatePresence mode='wait'>
				<motion.div
					key={`${activeProperty}-grid`}
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: -30 }}
					transition={{ duration: 0.4, delay: 0.1 }}
					className='grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mt-6'
				>
					{currentProperty.listings.map((apartment, index) => (
						<motion.div
							key={apartment.id}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.3, delay: index * 0.1 }}
							className='space-y-4 sm:space-y-6'
						>
							<Link
								href={`/properties/${apartment.id}`}
								className='block p-3 sm:p-4 border border-gray-200 rounded-lg hover:shadow-lg transition-all duration-300 hover:border-primary/20 group'
							>
								<div className='relative overflow-hidden rounded-lg mb-3 sm:mb-4'>
									<Image
										src={apartment.mainImg}
										alt={apartment.title}
										width={400}
										height={200}
										className='w-full h-40 sm:h-48 object-cover transition-transform duration-300 group-hover:scale-105'
									/>
									<div
										className={`absolute top-2 right-2 ${getPropertyColorClasses(
											activeProperty,
											"bg",
										)} text-white px-2 py-1 rounded-full text-xs font-medium`}
									>
										{getPropertyDisplayName(activeProperty)}
									</div>
								</div>

								<h3 className='text-lg sm:text-xl font-semibold mb-2 group-hover:text-primary transition-colors'>
									{apartment.title} (
									{getPropertyDisplayName(activeProperty)})
								</h3>

								<p className='text-gray-600 mb-2 text-sm sm:text-base font-medium'>
									{apartment.avgPrice}
								</p>

								<div className='flex items-center text-gray-500 text-sm sm:text-base mb-3'>
									<Icon
										icon='mdi:map-marker'
										className='w-4 h-4 mr-1'
									/>
									{apartment.location}
								</div>

								<button className='w-full mt-3 py-3 sm:py-4 text-sm sm:text-base bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors duration-300 flex items-center justify-center gap-2'>
									<Icon icon='mdi:shield-check' className='w-4 h-4' />
									Secure Your Spot
								</button>
							</Link>
						</motion.div>
					))}
				</motion.div>
			</AnimatePresence>

			{/* Call to Action */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.4 }}
				className='mt-12 text-center'
			>
				<div className='bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8'>
					<h3 className='text-2xl font-bold text-gray-900 mb-4'>
						Ready to Find Your Dream Home?
					</h3>
					<p className='text-gray-600 mb-6 max-w-2xl mx-auto'>
						Schedule a tour today and experience the luxury and
						comfort of {currentProperty.title}. Our team is ready to
						help you find the perfect unit.
					</p>
					<div className='flex flex-col sm:flex-row gap-4 justify-center'>
						<Link href='/contact'>
							<button
								className={`px-8 py-4 bg-gradient-to-r ${getGradientClasses(
									activeProperty,
								)} text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2`}
							>
								<Icon icon='mdi:calendar' className='w-5 h-5' />
								Schedule a Tour
							</button>
						</Link>
						<Link href='/properties'>
							<button className='px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-primary hover:text-primary transition-all duration-300 flex items-center gap-2'>
								<Icon icon='mdi:home-search' className='w-5 h-5' />
								View All Properties
							</button>
						</Link>
					</div>
				</div>
			</motion.div>
		</div>
	);
};

export default PropsNav;
