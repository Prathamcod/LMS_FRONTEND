import { useMemo, useState } from "react";
import {
	Award,
	CheckCircle2,
	ChevronDown,
	Clock3,
	Heart,
	PlayCircle,
	Star,
	Users,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { catalogCourses, getCourseById } from "../utils/courseCatalog";

const CourseDetails = () => {
	const { id } = useParams();
	const [openModuleIndex, setOpenModuleIndex] = useState(0);
	const [isWishlisted, setIsWishlisted] = useState(false);

	const course = useMemo(() => getCourseById(id), [id]);

	const relatedCourses = useMemo(() => {
		if (!course) return [];

		return catalogCourses
			.filter((item) => item.id !== course.id && item.category === course.category)
			.slice(0, 4);
	}, [course]);

	if (!course) {
		return (
			<section className="bg-gray-50 px-6 py-16">
				<div className="mx-auto max-w-4xl rounded-2xl border border-gray-200 bg-white p-10 text-center">
					<h1 className="text-3xl font-bold text-gray-900">Course not found</h1>
					<p className="mt-3 text-gray-600">
						The course you are looking for may have been removed or moved.
					</p>
					<Link
						to="/courses"
						className="mt-6 inline-flex rounded-xl bg-black px-6 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition"
					>
						Back to Courses
					</Link>
				</div>
			</section>
		);
	}

	return (
		<section className="bg-white px-6 py-8 md:py-10">
			<div className="mx-auto max-w-7xl">
				<div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
					<div className="space-y-10">
						<div className="border-b border-gray-200 pb-10">
							<div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_360px] md:items-start">
								<div>
									<p className="inline-flex rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-700">
										{course.category}
									</p>
									<h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-gray-900 md:text-5xl">
										{course.title}
									</h1>
									<p className="mt-4 max-w-3xl text-base leading-8 text-gray-600">
										{course.shortDescription}
									</p>

									<div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-700">
										<p className="font-medium text-gray-900">Instructor: {course.instructor}</p>
										<p className="inline-flex items-center gap-1.5">
											<Star size={15} className="fill-amber-400 text-amber-400" />
											<span className="font-semibold">{course.rating}</span>
											<span className="text-gray-500">({course.reviewCount.toLocaleString()} reviews)</span>
										</p>
										<p className="inline-flex items-center gap-1.5">
											<Users size={15} className="text-gray-500" />
											{course.studentsEnrolled.toLocaleString()} students enrolled
										</p>
										<p className="inline-flex items-center gap-1.5">
											<Clock3 size={15} className="text-gray-500" />
											Duration: {course.durationLabel}
										</p>
										<p>Level: <span className="font-semibold">{course.level}</span></p>
										<p>Price: <span className="font-semibold">{course.priceLabel}</span></p>
									</div>

									<div className="mt-8 flex flex-wrap gap-3">
										<button className="rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800 transition">
											Enroll Now
										</button>
										<button
											onClick={() => setIsWishlisted((previous) => !previous)}
											className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition"
										>
											<Heart
												size={16}
												className={isWishlisted ? "fill-red-500 text-red-500" : ""}
											/>
											{isWishlisted ? "Wishlisted" : "Add to Wishlist"}
										</button>
									</div>
								</div>

								<div className="rounded-2xl border border-gray-200 bg-gray-50 p-3">
									<div className="relative overflow-hidden rounded-xl">
										<img
											src={`${course.image}?auto=format&fit=crop&w=1000&q=75`}
											alt={course.title}
											className="h-56 w-full object-cover md:h-64"
										/>
										<button className="absolute inset-0 m-auto grid h-14 w-14 place-items-center rounded-full bg-black/85 text-white hover:bg-black transition">
											<PlayCircle size={28} />
										</button>
									</div>
									<p className="mt-3 text-sm leading-6 text-gray-600">
										Preview this course and see the teaching style before you enroll.
									</p>
								</div>
							</div>
						</div>

						<div className="border-b border-gray-200 pb-10">
							<h2 className="text-2xl font-semibold text-gray-900">Course Overview</h2>
							<p className="mt-4 max-w-4xl text-base leading-8 text-gray-600">{course.description}</p>

							<div className="mt-7">
								<h3 className="text-lg font-semibold text-gray-900">What you'll learn</h3>
								<ul className="mt-4 grid gap-3 md:grid-cols-2">
									{course.learnPoints.map((point) => (
										<li key={point} className="flex items-start gap-2.5 text-sm text-gray-700">
											<CheckCircle2 size={16} className="mt-0.5 text-emerald-600" />
											{point}
										</li>
									))}
								</ul>
							</div>
						</div>

						<div className="border-b border-gray-200 pb-10">
							<div className="mb-6 flex flex-wrap items-center justify-between gap-2">
								<h2 className="text-2xl font-semibold text-gray-900">Course Curriculum</h2>
								<p className="text-sm text-gray-600">
									{course.totalLectures} lectures • {course.durationLabel} total
								</p>
							</div>

							<div className="space-y-3">
								{course.curriculum.map((moduleItem, moduleIndex) => {
									const isOpen = openModuleIndex === moduleIndex;

									return (
										<div key={moduleItem.title} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
											<button
												onClick={() =>
													setOpenModuleIndex((previous) =>
														previous === moduleIndex ? -1 : moduleIndex,
													)
												}
												className="flex w-full items-center justify-between bg-white px-4 py-3.5 text-left hover:bg-gray-50 transition"
											>
												<span className="font-semibold text-gray-900">{moduleItem.title}</span>
												<ChevronDown
													size={18}
													className={`text-gray-500 transition ${isOpen ? "rotate-180" : ""}`}
												/>
											</button>

											{isOpen && (
												<div className="border-t border-gray-200 bg-gray-50 px-4 py-3">
													<ul className="space-y-2.5">
														{moduleItem.lessons.map((lesson) => (
															<li
																key={lesson.title}
																className="flex items-center justify-between text-sm text-gray-700"
															>
																<span>{lesson.title}</span>
																<span className="text-gray-500">{lesson.duration}</span>
															</li>
														))}
													</ul>
												</div>
											)}
										</div>
									);
								})}
							</div>
						</div>

						<div className="grid gap-8 md:grid-cols-2">
							<div>
								<h2 className="text-2xl font-semibold text-gray-900">Instructor</h2>
								<div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start">
									<img
										src={`${course.instructorProfile.avatar}?auto=format&fit=crop&w=280&q=70`}
										alt={course.instructorProfile.name}
										className="h-24 w-24 rounded-2xl object-cover"
									/>

									<div>
										<h3 className="text-xl font-semibold text-gray-900">{course.instructorProfile.name}</h3>
										<p className="mt-2 text-sm leading-6 text-gray-600">{course.instructorProfile.bio}</p>
										<p className="mt-3 text-sm font-medium text-gray-700">
											{course.instructorProfile.coursesTaught} Courses •{" "}
											{course.instructorProfile.totalStudents.toLocaleString()} Students
										</p>
									</div>
								</div>
							</div>

							<div>
								<h2 className="text-2xl font-semibold text-gray-900">Course Reviews & Ratings</h2>
								<div className="mt-4 flex items-center gap-3">
									<p className="text-3xl font-bold text-gray-900">{course.rating}</p>
									<div>
										<p className="inline-flex items-center gap-1 text-amber-500">
											{Array.from({ length: 5 }).map((_, index) => (
												<Star key={index} size={15} className="fill-amber-400 text-amber-400" />
											))}
										</p>
										<p className="text-sm text-gray-600">{course.reviewCount.toLocaleString()} reviews</p>
									</div>
								</div>

								<div className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
									{course.reviews.map((review) => (
										<article key={review.id} className="py-4">
											<div className="flex items-center justify-between">
												<p className="font-semibold text-gray-900">{review.name}</p>
												<p className="inline-flex items-center gap-1 text-sm text-amber-500">
													<Star size={14} className="fill-amber-400 text-amber-400" />
													{review.rating}
												</p>
											</div>
											<p className="mt-2 text-sm leading-6 text-gray-700">"{review.comment}"</p>
										</article>
									))}
								</div>
							</div>
						</div>

						<div className="grid gap-8 border-t border-gray-200 pt-10 md:grid-cols-2">
							<div>
								<h2 className="text-xl font-semibold text-gray-900">Requirements</h2>
								<ul className="mt-4 space-y-3">
									{course.requirements.map((requirement) => (
										<li key={requirement} className="flex items-start gap-2 text-sm text-gray-700">
											<span className="mt-2 h-1.5 w-1.5 rounded-full bg-gray-400" />
											{requirement}
										</li>
									))}
								</ul>
							</div>

							<div>
								<h2 className="text-xl font-semibold text-gray-900">This Course Includes</h2>
								<ul className="mt-4 space-y-3">
									{course.includes.map((item) => (
										<li key={item} className="flex items-start gap-2 text-sm text-gray-700">
											<Award size={15} className="mt-0.5 text-gray-500" />
											{item}
										</li>
									))}
								</ul>
							</div>
						</div>

						{relatedCourses.length > 0 && (
							<div className="border-t border-gray-200 pt-10">
								<h2 className="text-2xl font-semibold text-gray-900">You may also like</h2>
								<div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
									{relatedCourses.map((relatedCourse) => (
										<article
											key={relatedCourse.id}
											className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
										>
											<img
												src={`${relatedCourse.image}?auto=format&fit=crop&w=600&q=70`}
												alt={relatedCourse.title}
												className="h-28 w-full object-cover"
											/>
											<div className="p-3.5">
												<h3 className="text-sm font-semibold text-gray-900 line-clamp-2">
													{relatedCourse.title}
												</h3>
												<p className="mt-1 text-xs text-gray-500">{relatedCourse.instructor}</p>
												<Link
													to={`/courses/${relatedCourse.id}`}
													className="mt-3 inline-flex rounded-lg border border-black px-3 py-1.5 text-xs font-semibold text-black hover:bg-black hover:text-white transition"
												>
													View Course
												</Link>
											</div>
										</article>
									))}
								</div>
							</div>
						)}
					</div>

					<aside className="hidden lg:block">
						<div className="sticky top-24 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
							<p className="text-3xl font-bold text-gray-900">{course.priceLabel}</p>
							<button className="mt-4 w-full rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800 transition">
								Enroll Now
							</button>
							<p className="mt-4 text-xs leading-5 text-gray-500">30-day money-back guarantee</p>

							<ul className="mt-4 space-y-2.5 text-sm text-gray-700">
								<li className="flex items-center gap-2">
									<CheckCircle2 size={15} className="text-emerald-600" />
									Full lifetime access
								</li>
								<li className="flex items-center gap-2">
									<CheckCircle2 size={15} className="text-emerald-600" />
									Access on mobile and desktop
								</li>
								<li className="flex items-center gap-2">
									<CheckCircle2 size={15} className="text-emerald-600" />
									Certificate of completion
								</li>
							</ul>
						</div>
					</aside>
				</div>
			</div>

			<div className="fixed inset-x-0 bottom-0 z-1000 border-t border-gray-200 bg-white p-3 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] lg:hidden">
				<div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
					<p className="text-lg font-bold text-gray-900">{course.priceLabel}</p>
					<button className="rounded-xl bg-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition">
						Enroll Now
					</button>
				</div>
			</div>
		</section>
	);
};

export default CourseDetails;

