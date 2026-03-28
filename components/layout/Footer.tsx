import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#1A1A1A] text-white py-16 border-t border-white/10">
            <div className="container mx-auto px-4 grid md:grid-cols-4 gap-12">
                <div className="space-y-4">
                    <Link href="/" className="text-2xl font-bold flex items-center gap-2">
                        <span className="text-[#D4AF37]">Litho</span>Solution
                    </Link>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Precision Geological Intelligence for Mineral Exploration in Zimbabwe and beyond.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold mb-4 text-white">Services</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><Link href="#" className="hover:text-[#D4AF37]">Exploration & Mining</Link></li>
                        <li><Link href="#" className="hover:text-[#D4AF37]">LiDAR Surveys</Link></li>
                        <li><Link href="#" className="hover:text-[#D4AF37]">Geophysical Analysis</Link></li>
                        <li><Link href="#" className="hover:text-[#D4AF37]">Report Generation</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4 text-white">Contact</h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-[#D4AF37]" />
                            <span>Harare, Zimbabwe</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-[#D4AF37]" />
                            <a href="mailto:info@lithosolution.com" className="hover:text-white">info@lithosolution.com</a>
                        </li>
                        <li className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-[#D4AF37]" />
                            <span>+263 78 2639925</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4 text-white">Legal</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><Link href="#" className="hover:text-white">Privacy Policy</Link></li>
                        <li><Link href="#" className="hover:text-white">Terms of Service</Link></li>
                    </ul>
                </div>
            </div>
            <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-xs text-gray-500">
                © {new Date().getFullYear()} Litho Solution. All rights reserved.
            </div>
        </footer>
    );
}
