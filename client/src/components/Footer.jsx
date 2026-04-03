import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./ui/Logo";

const Footer = () => {
	return (
		<footer className="bg-zinc-950 px-6 pt-14 pb-6 text-zinc-200">
			<div className="mx-auto max-w-7xl">
				<div className="grid gap-10 border-b border-zinc-800 pb-10 md:grid-cols-2 lg:grid-cols-4">
					<div>
						<div className="[&>div>span:last-child]:text-white">
							<Logo />
						</div>
						<p className="mt-4 max-w-sm text-sm leading-6 text-zinc-400">
							EduSphere helps learners build real-world skills through practical
							courses, guided learning paths, and expert instruction.
						</p>

						<div className="mt-6 flex items-center gap-3">
							{[Facebook, Linkedin, Instagram].map((Icon, index) => (
								<a
									key={index}
									href="#"
									className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-700 text-zinc-300 transition hover:border-zinc-500 hover:bg-zinc-900 hover:text-white"
									aria-label="Social media"
								>
									<Icon size={16} />
								</a>
							))}
						</div>
					</div>

					<div>
						<h3 className="text-base font-semibold text-white">Company</h3>
						<ul className="mt-4 space-y-3 text-sm text-zinc-400">
							<li><a href="#" className="hover:text-white transition">About Us</a></li>
							<li><a href="#" className="hover:text-white transition">Careers</a></li>
							<li><a href="#" className="hover:text-white transition">Blog</a></li>
							<li><a href="#" className="hover:text-white transition">Press</a></li>
						</ul>
					</div>

					<div>
						<h3 className="text-base font-semibold text-white">Explore</h3>
						<ul className="mt-4 space-y-3 text-sm text-zinc-400">
							<li><a href="#" className="hover:text-white transition">All Courses</a></li>
							<li><a href="#" className="hover:text-white transition">Categories</a></li>
							<li><a href="#" className="hover:text-white transition">Instructor Hub</a></li>
							<li><a href="#" className="hover:text-white transition">Student Dashboard</a></li>
						</ul>
					</div>

					<div>
						<h3 className="text-base font-semibold text-white">Contact</h3>
						<ul className="mt-4 space-y-3 text-sm text-zinc-400">
							<li className="flex items-start gap-2">
								<Mail size={16} className="mt-0.5 text-zinc-500" />
								<span>support@edusphere.com</span>
							</li>
							<li className="flex items-start gap-2">
								<Phone size={16} className="mt-0.5 text-zinc-500" />
								<span>+1 (800) 456-9087</span>
							</li>
							<li className="flex items-start gap-2">
								<MapPin size={16} className="mt-0.5 text-zinc-500" />
								<span>125 Learning Street, New York, NY</span>
							</li>
						</ul>
					</div>
				</div>

				<div className="flex flex-col gap-3 pt-6 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
					<p>© {new Date().getFullYear()} EduSphere. All rights reserved.</p>
					<div className="flex items-center gap-5">
						<a href="#" className="hover:text-zinc-300 transition">Privacy Policy</a>
						<a href="#" className="hover:text-zinc-300 transition">Terms of Service</a>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
