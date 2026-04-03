import { useMemo, useState } from "react";
import { Clock3, Search, SlidersHorizontal, Star, X } from "lucide-react";
import { Link } from "react-router-dom";
import { catalogCourses } from "../utils/courseCatalog";

const categoryOptions = [
	"Web Development",
	"Data Science",
	"UI/UX Design",
	"Marketing",
	"Business",
];

const levelOptions = ["Beginner", "Intermediate", "Advanced"];
const priceOptions = ["Free", "Paid"];
const ratingOptions = ["4", "3"];
const durationOptions = ["0-2", "3-6", "6+"];

const sortOptions = [
	{ value: "popular", label: "Most Popular" },
	{ value: "newest", label: "Newest" },
	{ value: "highest-rated", label: "Highest Rated" },
	{ value: "price-low-high", label: "Price: Low to High" },
	{ value: "price-high-low", label: "Price: High to Low" },
];

const durationInRange = (hours, range) => {
	if (range === "0-2") return hours <= 2;
	if (range === "3-6") return hours >= 3 && hours <= 6;
	if (range === "6+") return hours > 6;

	return true;
};

const initialFilters = {
	categories: [],
	levels: [],
	prices: [],
	rating: "",
	duration: "",
};

const enrichedCourses = catalogCourses;

const FilterPanel = ({ draftFilters, setDraftFilters, onApply, onClear }) => {
	const toggleArrayFilter = (key, value) => {
		setDraftFilters((previous) => {
			const exists = previous[key].includes(value);

			return {
				...previous,
				[key]: exists
					? previous[key].filter((item) => item !== value)
					: [...previous[key], value],
			};
		});
	};

	const setSingleFilter = (key, value) => {
		setDraftFilters((previous) => ({
			...previous,
			[key]: previous[key] === value ? "" : value,
		}));
	};

	const sectionTitleClass = "text-sm font-semibold text-gray-900";

	return (
		<div className="space-y-7">
			<div>
				<h3 className={sectionTitleClass}>Category</h3>
				<div className="mt-3 space-y-2.5">
					{categoryOptions.map((category) => (
						<label key={category} className="flex items-center gap-2.5 text-sm text-gray-700">
							<input
								type="checkbox"
								checked={draftFilters.categories.includes(category)}
								onChange={() => toggleArrayFilter("categories", category)}
								className="h-4 w-4 rounded border-gray-300"
							/>
							{category}
						</label>
					))}
				</div>
			</div>

			<div>
				<h3 className={sectionTitleClass}>Level</h3>
				<div className="mt-3 space-y-2.5">
					{levelOptions.map((level) => (
						<label key={level} className="flex items-center gap-2.5 text-sm text-gray-700">
							<input
								type="checkbox"
								checked={draftFilters.levels.includes(level)}
								onChange={() => toggleArrayFilter("levels", level)}
								className="h-4 w-4 rounded border-gray-300"
							/>
							{level}
						</label>
					))}
				</div>
			</div>

			<div>
				<h3 className={sectionTitleClass}>Price</h3>
				<div className="mt-3 space-y-2.5">
					{priceOptions.map((priceType) => (
						<label key={priceType} className="flex items-center gap-2.5 text-sm text-gray-700">
							<input
								type="checkbox"
								checked={draftFilters.prices.includes(priceType)}
								onChange={() => toggleArrayFilter("prices", priceType)}
								className="h-4 w-4 rounded border-gray-300"
							/>
							{priceType}
						</label>
					))}
				</div>
			</div>

			<div>
				<h3 className={sectionTitleClass}>Rating</h3>
				<div className="mt-3 space-y-2.5">
					{ratingOptions.map((rating) => (
						<label key={rating} className="flex items-center gap-2.5 text-sm text-gray-700">
							<input
								type="radio"
								name="rating"
								checked={draftFilters.rating === rating}
								onChange={() => setSingleFilter("rating", rating)}
								className="h-4 w-4 border-gray-300"
							/>
							{rating}★ & above
						</label>
					))}
				</div>
			</div>

			<div>
				<h3 className={sectionTitleClass}>Duration</h3>
				<div className="mt-3 space-y-2.5">
					{durationOptions.map((durationRange) => (
						<label
							key={durationRange}
							className="flex items-center gap-2.5 text-sm text-gray-700"
						>
							<input
								type="radio"
								name="duration"
								checked={draftFilters.duration === durationRange}
								onChange={() => setSingleFilter("duration", durationRange)}
								className="h-4 w-4 border-gray-300"
							/>
							{durationRange === "0-2"
								? "0–2 hours"
								: durationRange === "3-6"
								? "3–6 hours"
								: "6+ hours"}
						</label>
					))}
				</div>
			</div>

			<div className="flex gap-3 pt-2">
				<button
					onClick={onApply}
					className="flex-1 rounded-xl bg-black px-4 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition"
				>
					Apply Filters
				</button>
				<button
					onClick={onClear}
					className="flex-1 rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition"
				>
					Clear Filters
				</button>
			</div>
		</div>
	);
};

const CoursePage = () => {
	const [searchTerm, setSearchTerm] = useState("");
	const [sortBy, setSortBy] = useState("popular");
	const [visibleCount, setVisibleCount] = useState(6);
	const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
	const [draftFilters, setDraftFilters] = useState(initialFilters);
	const [appliedFilters, setAppliedFilters] = useState(initialFilters);

	const filteredCourses = useMemo(() => {
		const normalizedSearch = searchTerm.trim().toLowerCase();

		return enrichedCourses.filter((course) => {
			const searchableText = `${course.title} ${course.instructor} ${course.category}`.toLowerCase();

			const matchesSearch =
				normalizedSearch.length === 0 || searchableText.includes(normalizedSearch);

			const matchesCategory =
				appliedFilters.categories.length === 0 ||
				appliedFilters.categories.includes(course.category);

			const matchesLevel =
				appliedFilters.levels.length === 0 || appliedFilters.levels.includes(course.level);

			const priceType = course.priceValue === 0 ? "Free" : "Paid";
			const matchesPrice =
				appliedFilters.prices.length === 0 || appliedFilters.prices.includes(priceType);

			const minRating = appliedFilters.rating ? Number(appliedFilters.rating) : null;
			const matchesRating = minRating ? Number(course.rating) >= minRating : true;

			const matchesDuration = appliedFilters.duration
				? durationInRange(course.durationHours, appliedFilters.duration)
				: true;

			return (
				matchesSearch &&
				matchesCategory &&
				matchesLevel &&
				matchesPrice &&
				matchesRating &&
				matchesDuration
			);
		});
	}, [searchTerm, appliedFilters]);

	const sortedCourses = useMemo(() => {
		const items = [...filteredCourses];

		if (sortBy === "newest") {
			items.sort((first, second) => second.createdAt - first.createdAt);
		} else if (sortBy === "highest-rated") {
			items.sort((first, second) => Number(second.rating) - Number(first.rating));
		} else if (sortBy === "price-low-high") {
			items.sort((first, second) => first.priceValue - second.priceValue);
		} else if (sortBy === "price-high-low") {
			items.sort((first, second) => second.priceValue - first.priceValue);
		} else {
			items.sort((first, second) => second.popularity - first.popularity);
		}

		return items;
	}, [filteredCourses, sortBy]);

	const visibleCourses = sortedCourses.slice(0, visibleCount);

	const suggestions = useMemo(() => {
		if (!searchTerm.trim()) {
			return [];
		}

		const normalized = searchTerm.toLowerCase();
		const titles = enrichedCourses
			.map((course) => course.title)
			.filter((title) => title.toLowerCase().includes(normalized));

		return [...new Set(titles)].slice(0, 5);
	}, [searchTerm]);

	const applyFilters = () => {
		setAppliedFilters(draftFilters);
		setVisibleCount(6);
		setIsMobileFilterOpen(false);
	};

	const clearFilters = () => {
		setDraftFilters(initialFilters);
		setAppliedFilters(initialFilters);
		setVisibleCount(6);
		setIsMobileFilterOpen(false);
	};

	return (
		<section className="bg-gray-50 px-6 py-12 md:py-14">
			<div className="mx-auto max-w-7xl">
				<header className="mb-8 md:mb-10">
					<h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
						Explore Our Courses
					</h1>
					<p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-600">
						Discover expert-led courses and start building your skills today.
					</p>
				</header>

				<div className="relative mb-6 md:mb-8">
					<Search
						size={18}
						className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
					/>
					<input
						type="search"
						value={searchTerm}
						onChange={(event) => {
							setSearchTerm(event.target.value);
							setVisibleCount(6);
						}}
						placeholder="Search courses (e.g., Web Development, UI Design)"
						className="w-full rounded-2xl border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-500 focus:border-gray-900 focus:ring-2 focus:ring-gray-200"
					/>

					{suggestions.length > 0 && (
						<div className="absolute z-20 mt-2 w-full rounded-xl border border-gray-200 bg-white shadow-lg">
							{suggestions.map((suggestion) => (
								<button
									key={suggestion}
									onClick={() => setSearchTerm(suggestion)}
									className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 transition"
								>
									{suggestion}
								</button>
							))}
						</div>
					)}
				</div>

				<div className="mb-5 flex flex-wrap items-center justify-between gap-3">
					<p className="text-sm font-medium text-gray-600">
						{sortedCourses.length} course{sortedCourses.length === 1 ? "" : "s"} found
					</p>

					<div className="flex items-center gap-3">
						<button
							onClick={() => setIsMobileFilterOpen(true)}
							className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition lg:hidden"
						>
							<SlidersHorizontal size={16} />
							Filters
						</button>

						<div className="inline-flex items-center gap-2">
							<label htmlFor="sort-courses" className="text-sm font-medium text-gray-700">
								Sort by:
							</label>
							<select
								id="sort-courses"
								value={sortBy}
								onChange={(event) => {
									setSortBy(event.target.value);
									setVisibleCount(6);
								}}
								className="rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-black"
							>
								{sortOptions.map((option) => (
									<option key={option.value} value={option.value}>
										{option.label}
									</option>
								))}
							</select>
						</div>
					</div>
				</div>

				<div className="grid gap-7 lg:grid-cols-[280px_1fr]">
					<aside className="hidden rounded-2xl border border-gray-200 bg-white p-5 h-fit lg:block">
						<FilterPanel
							draftFilters={draftFilters}
							setDraftFilters={setDraftFilters}
							onApply={applyFilters}
							onClear={clearFilters}
						/>
					</aside>

					<div>
						{visibleCourses.length === 0 ? (
							<div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
								<h3 className="text-xl font-semibold text-gray-900">No courses found</h3>
								<p className="mt-2 text-sm text-gray-600">
									Try a different keyword or clear your selected filters.
								</p>
								<button
									onClick={clearFilters}
									className="mt-5 rounded-xl bg-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition"
								>
									Clear Filters
								</button>
							</div>
						) : (
							<>
								<div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
									{visibleCourses.map((course) => (
										<article
											key={course.id}
											className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:-translate-y-0.5 hover:shadow-md transition"
										>
											<img
												src={`${course.image}?auto=format&fit=crop&w=900&q=70`}
												alt={course.title}
												loading="lazy"
												decoding="async"
												className="h-44 w-full object-cover"
											/>

											<div className="p-5">
												<p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
													{course.category} • {course.level}
												</p>
												<h3 className="mt-2 text-xl font-semibold leading-7 text-gray-900">
													{course.title}
												</h3>
												<p className="mt-1.5 text-sm text-gray-600">By {course.instructor}</p>

												<div className="mt-4 flex items-center justify-between text-sm text-gray-600">
													<span className="inline-flex items-center gap-1.5">
														<Star size={15} className="fill-amber-400 text-amber-400" />
														{course.rating}
													</span>
													<span className="inline-flex items-center gap-1.5">
														<Clock3 size={15} />
														{course.durationHours} hours
													</span>
												</div>

												<div className="mt-5 flex items-center justify-between">
													<p className="text-lg font-bold text-gray-900">{course.priceLabel}</p>
													<Link
														to={`/courses/${course.id}`}
														className="rounded-lg border border-black px-4 py-2 text-sm font-semibold text-black hover:bg-black hover:text-white transition"
													>
														View Course
													</Link>
												</div>
											</div>
										</article>
									))}
								</div>

								{visibleCount < sortedCourses.length && (
									<div className="mt-8 text-center">
										<button
											onClick={() => setVisibleCount((previous) => previous + 6)}
											className="rounded-xl bg-black px-7 py-3 text-sm font-semibold text-white hover:bg-gray-800 transition"
										>
											Load More
										</button>
									</div>
								)}
							</>
						)}
					</div>
				</div>
			</div>

			{isMobileFilterOpen && (
				<div className="fixed inset-0 z-1000 bg-black/40 lg:hidden">
					<div className="absolute right-0 top-0 h-full w-[86%] max-w-sm overflow-y-auto bg-white p-5 shadow-2xl">
						<div className="mb-4 flex items-center justify-between">
							<h2 className="text-lg font-semibold text-gray-900">Filters</h2>
							<button
								onClick={() => setIsMobileFilterOpen(false)}
								className="rounded-lg p-1.5 hover:bg-gray-100"
								aria-label="Close filters"
							>
								<X size={18} />
							</button>
						</div>

						<FilterPanel
							draftFilters={draftFilters}
							setDraftFilters={setDraftFilters}
							onApply={applyFilters}
							onClear={clearFilters}
						/>
					</div>
				</div>
			)}
		</section>
	);
};

export default CoursePage;

