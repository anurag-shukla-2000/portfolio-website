export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* About / Branding */}
        <div className="space-y-4">
          <h2 className="text-white font-bold text-xl">Anurag Shukla</h2>
          <p className="text-gray-400 text-sm">
            Machine Learning Engineer & Creative Designer.  
            Building smart systems, web solutions, and creative products.
          </p>
        </div>

        {/* Contact */}
        <div className="space-y-2">
          <h3 className="text-white font-semibold text-lg">Contact</h3>
          <p className="text-gray-400 text-sm">📞 +91-9244967565</p>
          <p className="text-gray-400 text-sm">📧 <a href="mailto:anurags17shukla@gmail.com" className="hover:text-white transition">anurags17shukla@gmail.com</a></p>
          <p className="text-gray-400 text-sm">🌐 Bhopal, MP, India</p>
        </div>

        {/* Platforms & Social Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white text-lg">Hire & Connect</h3>
            <div className="grid grid-cols-2 gap-3">
              <a 
                href="https://www.upwork.com/freelancers/~0145b31a2d167c0405" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center p-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors group"
              >
                <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center mr-2">
                  <span className="text-white text-xs font-bold">U</span>
                </div>
                <span className="text-sm font-medium text-gray-200 group-hover:text-orange-400">Upwork</span>
              </a>
              
              <a 
                href="https://www.fiverr.com/sellers/anurag_shukla__" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center p-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors group"
              >
                <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center mr-2">
                  <span className="text-white text-xs font-bold">F</span>
                </div>
                <span className="text-sm font-medium text-gray-200 group-hover:text-green-400">Fiverr</span>
              </a>
              
              <a 
                href="https://www.linkedin.com/in/anurag-shukla-0a338217a/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center p-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors group"
              >
                <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center mr-2">
                  <span className="text-white text-xs font-bold">in</span>
                </div>
                <span className="text-sm font-medium text-gray-200 group-hover:text-blue-400">LinkedIn</span>
              </a>
              
              <a 
                href="https://github.com/anurag-shukla-2000" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center p-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors group"
              >
                <div className="w-6 h-6 bg-gray-700 rounded flex items-center justify-center mr-2">
                  <span className="text-white text-xs font-bold">G</span>
                </div>
                <span className="text-sm font-medium text-gray-200 group-hover:text-gray-100">GitHub</span>
              </a>
            </div>
          </div>
        </div>


      {/* Bottom Bar */}
      <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Anurag Shukla. All rights reserved.
      </div>
    </footer>
  );
}
