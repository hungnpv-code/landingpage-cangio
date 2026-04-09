/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Phone, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Mail, 
  MessageSquare,
  Menu,
  X
} from "lucide-react";
import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Trang chủ", href: "#" },
    { name: "Tổng quan", href: "#overview" },
    { name: "Tiện ích", href: "#amenities" },
    { name: "Vị trí", href: "#location" },
    { name: "Mặt bằng", href: "#masterplan" },
    { name: "Liên hệ", href: "#contact" },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/80 backdrop-blur-md shadow-lg py-3" : "bg-transparent py-6"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className={`text-xl font-bold uppercase tracking-widest transition-colors ${isScrolled ? "text-primary" : "text-white"}`}>
          Vinhomes Cần Giờ
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-semibold transition-colors hover:text-secondary ${
                isScrolled ? "text-primary" : "text-white"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center space-x-6">
          <a 
            href="tel:0356157788" 
            className={`text-sm font-bold flex items-center gap-2 transition-colors hover:text-secondary ${
              isScrolled ? "text-primary" : "text-white"
            }`}
          >
            <Phone size={16} />
            0356157788
          </a>
          <a 
            href="#contact" 
            className="bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-primary/90 transition-all transform hover:scale-105"
          >
            Đăng ký tư vấn
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? "text-primary" : "text-white"} /> : <Menu className={isScrolled ? "text-primary" : "text-white"} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white absolute top-full left-0 right-0 shadow-xl p-6 flex flex-col space-y-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-primary font-semibold text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:0356157788" 
            className="text-primary font-bold flex items-center gap-2"
          >
            <Phone size={18} />
            0356157788
          </a>
          <a 
            href="#contact" 
            className="bg-primary text-white px-6 py-3 rounded-lg text-center font-bold"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Đăng ký tư vấn
          </a>
        </motion.div>
      )}
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[800px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxJcf8phv6b2iXbez47rhErFi2dpUeZOabuGFT_5G64cQ5PBbpB4RuqgwSldVz_l0GQax0afiLuQqC_D9eirsHspM3BWqSuVZzHh5XQqeE71zH1N-qPWHEcC3nhZfKWlnCasdYtrO4TYMRHMPE-BUSM8nBv998YLdGLLB9T4keoa36IRiglloC_okQEuAR6vb4aew2uo69lFA8XEvlNEBY2L1eRMgq9ArE0o3goHPIbV7vOCLtUySaamQwGNkbX9BzZEITTB0zd0nX" 
          alt="Vinhomes Cần Giờ Hero"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/40 to-transparent"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Vinhomes Paradise<br />
            <span className="text-secondary-container">Kỳ Quan Giữa Biển Khơi</span>
          </h1>
          <p className="text-white/90 text-xl font-body mb-10 leading-relaxed max-w-xl">
            Khám phá biểu tượng sống thượng lưu mới tại Nam Sài Gòn. Nơi hội tụ tinh hoa thiên nhiên và kiến trúc đương đại bậc nhất Việt Nam.
          </p>
          <div className="flex flex-wrap gap-4">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact" 
              className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-bold text-lg shadow-lg"
            >
              Nhận Bảng Giá Gốc
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:0356157788" 
              className="bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-2 hover:bg-white hover:text-primary transition-all"
            >
              <Phone size={20} />
              0356157788
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Overview = () => {
  return (
    <section id="overview" className="py-24 bg-surface px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-8"
          >
            <span className="text-secondary font-headline font-bold tracking-widest uppercase text-sm">Tổng quan dự án</span>
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary leading-tight">
              Kiến Tạo Giá Trị <br />Sống Vĩnh Cửu
            </h2>
            <div className="space-y-6 text-on-surface/80 leading-relaxed text-lg">
              <p>
                Vinhomes Cần Giờ là dự án lấn biển quy mô lớn nhất Việt Nam, tọa lạc tại xã Long Hòa và thị trấn Cần Thạnh. 
                Đây không chỉ là một dự án bất động sản, mà là một thành phố tương lai của tri thức và nghỉ dưỡng.
              </p>
              <ul className="space-y-4 pt-4">
                {[
                  { label: "Quy mô", value: "2.870 ha - Siêu đô thị lấn biển" },
                  { label: "Chủ đầu tư", value: "Tập đoàn Vingroup" },
                  { label: "Vị trí", value: "Tâm điểm phát triển kinh tế biển TP.HCM" }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-secondary flex-shrink-0 mt-1" size={20} />
                    <div><strong className="text-primary">{item.label}:</strong> {item.value}</div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="h-64 rounded-2xl overflow-hidden shadow-xl"
              >
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxv_X03E8K5oE7scmCd_4lTtRX_VoF06n5sU6JYwoddFVfw0k4coBad1BARy6QLWzgehDVERBjY8O5WivUMCHeOh-qTkL1FV8ycQGym_JML5nFArgfHDPxUF6FWrjtsWGnWnkgi7ja0ZEjEly7g1L3af5hcWDU4YPB0f4pvJj2szf9t56iPy_fPRjROK5eDRY1fCWguxA-KrpFB8Sy60b2q2kfWDKC8D5U1JdwnOMYrW_wlCCqYqrlr8sVpIMA__SomRjokGMZSCZr" 
                  alt="Architecture"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="h-80 rounded-2xl overflow-hidden shadow-xl"
              >
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkxnHpwU0uIQs789g0tkTKEwymd-yI5zUyJahpL12D9EuAzj2QkkbuQUutOCUFAeu_b1EMkfEaHtDwC9kgDr6Nh0Wm2sHEOWZg47EG7eJF5bwSe23FWucUWGAMVFDjoMADjLpAS-zWQSJR_AI3y4syu8s7tNsftt4J6g5NvIV_OQe-_b9s7tsy_qO_LHMjV_w1TiO93YCocuntFD0rXSsNqp3UBp9wgNZGRdxeeCYQi0xP_fH-zV9X2ge4hSoF3FdO02Siab2ildlU" 
                  alt="City Model"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="pt-8"
            >
              <div className="h-full rounded-2xl overflow-hidden shadow-xl">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAn4onb5klcwVwD6XamMXcpywanctenRrDNivBVCxIdQU4zpNBY3tMkpKlIDetZR4aYyimoiDom2rDHOy22J0HMbKXOpYpX7k2vgzrTgX8HD5JqUrQ8clHovXm3AmVguAzbhwJaxdSPASu0HJjYRfzjI4znkXBiWF3C1WBBnmavAJfKLIYyxMM_EgfGVR32mCD4qPSSwz9V-MN7kKlp38pPu410U4W7LIny-D2HrLdU3Whpdr8mGrGh7LBXFHVtPzdSEr985sfciifh" 
                  alt="Coastline"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Location = () => {
  return (
    <section id="location" className="py-24 bg-surface-container-low px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-headline text-4xl md:text-5xl font-bold text-primary"
          >
            Vị Trí Độc Tôn
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-on-surface/60 mt-4 max-w-2xl mx-auto text-lg"
          >
            Kết nối giao thông thuận tiện qua Cầu Cần Giờ và tuyến đường Rừng Sác, rút ngắn thời gian di chuyển về trung tâm Quận 1 chỉ còn 45 phút.
          </motion.p>
        </div>
        
        <div className="rounded-3xl overflow-hidden editorial-shadow h-[600px] relative">
          <img 
            className="w-full h-full object-cover grayscale opacity-30" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmcyWVXUTZbimK5q_1mcXV4dRO8V-mTtp1qJDe_9NCzn_4bLBO1YElg6hbta6b4C5YsuEmyQwY6uran0AtrNtNY1eiHUFFxFq-AXLYb1MdIyYKy4F6VKHk7x15SsJfZEhZYDy5F0sgrkxEPMKF_Po4CkBHZoWv5h5HWhlo4D1F3_hqF0woXhCnnw3faPfBfNyzzCRptpW-IsUi0Uwd7VyQGo2saa_DFkJqZXuKMtZaQ7pdtF-VZyXsUeor5X6xlU2WgANNPe9c6qg7" 
            alt="Map Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="frosted-glass p-8 md:p-12 rounded-3xl max-w-lg text-center editorial-shadow"
            >
              <MapPin className="mx-auto text-5xl text-primary mb-6" size={48} />
              <h3 className="text-3xl font-headline font-bold text-primary mb-4">Trung Tâm Kết Nối</h3>
              <p className="text-on-surface-variant text-lg">
                Vinhomes Cần Giờ tọa lạc tại tâm điểm của "Vịnh Cần Giờ", nơi đang được đầu tư mạnh mẽ về hạ tầng cảng biển và du lịch sinh thái.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-6 text-left">
                <div className="bg-white/60 p-5 rounded-2xl shadow-sm">
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider">Đến Quận 1</span>
                  <p className="text-2xl font-bold text-primary mt-1">45 Phút</p>
                </div>
                <div className="bg-white/60 p-5 rounded-2xl shadow-sm">
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider">Sân Bay</span>
                  <p className="text-2xl font-bold text-primary mt-1">60 Phút</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Amenities = () => {
  const items = [
    {
      title: "Biển Nhân Tạo 21ha",
      desc: "Trải nghiệm nghỉ dưỡng tại gia với bãi cát trắng mịn và làn nước xanh mát quanh năm.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPZkW7bKktQtBdAlWw5noQzVzODQ0qZGa1t1bG8hlgCI7WQNc3zDaj-2Nv2U4qL_0YsqoeSSe6D3Y2RjdbNKkMnRomseF0IzvlfULy5mLHZAJ-lPudkRQ_tNMHBs_OHSJODXDiJ51GWRwRFnv3TpIBdwpmdrq08G3iNiL0FOQvYUgK-UlCLW7c1OMU_-gWbvyuDX3jKhZgcYk9SIrmeZV4xUNPlRioa9Jnw62uagcI3bz80wAP8bMqv22OqjGG-bgkaYSi8q1PAjH7"
    },
    {
      title: "Công Viên Ánh Sáng",
      desc: "Lấy cảm hứng từ Garden by the Bay, tạo nên không gian giải trí lung linh về đêm.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUH_jOR9amFg8nwzVNEhZ9hpY-rJbFwHYOBQOK9QDdxRK213g9sVQVDPu7mUfEv-JQt_O4uWZxHq-OWRHMV440OHHYYBs7m_XRrHgxg69vJv3dkvaO4U54BdKWQzscf42R-2OevyrcFjik5i9_oWAld8ECxlHwl145HmrUG6CikxPq2uPNOrYIuyn6uXYKn21Ud1vtEY5T_bd5jCeRf5i0DQvibmFfkpa-FGDfIZuWCGrBse8eDu6gFY6jugc6ebzqG_yIICv6Wc2z"
    },
    {
      title: "Vincom Mega Mall",
      desc: "Thiên đường mua sắm sầm uất với các thương hiệu xa xỉ hàng đầu thế giới.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-736vV_JcpuH115szjwYkgw8VPeaLUpi8ogJLw-pDkYde8iQM8unwzqpH2Y7pQHPbaZBALLp0TwVIlVFp0Bpvjcl4BykNT9yKjRpDhvUEQZUwI137HoYX2qjm_HUrkYpTi1vhEuAI4RoGQ8723-cjzA4oq56sjZ51wlpPTMf10N3-yfKyIs9yiFxUcb4MBEB7HchZFJBzR32nDIg-Q-bjxYhwvsgktEc70NiPhPTV0_7kJW3vW3Jn4BG0-iugu4D14QsPicN0n8H2"
    }
  ];

  return (
    <section id="amenities" className="py-24 bg-surface px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-headline text-4xl md:text-5xl font-bold text-primary"
            >
              Tiện Ích Đặc Quyền
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-on-surface/70 mt-4 text-lg"
            >
              Hệ sinh thái tiện ích "Tất cả trong một" mang chuẩn mực quốc tế, phục vụ cư dân tinh hoa mọi nhu cầu sống - làm việc - vui chơi.
            </motion.p>
          </div>
          <div className="hidden md:flex gap-4">
            <button className="w-14 h-14 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
              <ArrowLeft size={24} />
            </button>
            <button className="w-14 h-14 rounded-full border border-primary flex items-center justify-center bg-primary text-white hover:bg-secondary hover:border-secondary transition-all cursor-pointer">
              <ArrowRight size={24} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="h-[450px] rounded-2xl overflow-hidden mb-6 shadow-lg">
                <img 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  src={item.img} 
                  alt={item.title}
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-headline font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                {item.title}
              </h3>
              <p className="text-on-surface/60 text-lg leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MasterPlan = () => {
  return (
    <section id="masterplan" className="py-24 bg-surface-container-high/30 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="rounded-3xl overflow-hidden editorial-shadow bg-white p-4">
              <img 
                className="w-full h-auto rounded-2xl" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgBuphglzXf5qN6SVAKapoup3HVCCJZsrL2sFkZS-c7iqho2tSAH6W_8J1MwT5qPaeWa9cXZd4UzxT2NbdkaE2nqJ7XVdMI3IZyAGkbTGnUQFQ-_PSfw6r1OwrykNvAPCg5500VAfv82JVOKjIFlPJMa6_CidKnzWI5sGUTsxjXvuamyzKju9DbrgJ5q4Nxe3kzXJiAHAIlzhoc0gGzYdaP1oP2wdKo0oZVFprX4rR3mU-kuGS73-8Lk5P8vKzFImGD3VdyaZBjDN_" 
                alt="Master Plan"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 space-y-8"
          >
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">Quy Hoạch Bền Vững</h2>
            <p className="text-on-surface/80 text-xl leading-relaxed">
              Dự án được chia thành 5 phân khu chính: Phân khu A, B, C, D, E với các loại hình sản phẩm đa dạng từ Căn hộ cao cấp, Shophouse đến Biệt thự nghỉ dưỡng mặt biển.
            </p>
            <div className="space-y-4 pt-4">
              {[
                "Phân khu nghỉ dưỡng sinh thái",
                "Khu trung tâm thương mại & dịch vụ",
                "Khu phức hợp căn hộ biển"
              ].map((text, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-5 p-5 bg-white/60 rounded-2xl shadow-sm border border-white/40"
                >
                  <span className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center font-bold text-primary text-lg">
                    0{i + 1}
                  </span>
                  <span className="font-bold text-primary text-lg">{text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const scriptUrl = (import.meta as any).env.VITE_GOOGLE_SCRIPT_URL;
    
    if (!scriptUrl) {
      console.warn("VITE_GOOGLE_SCRIPT_URL is not set. Form submission will be simulated.");
      setStatus("loading");
      setTimeout(() => {
        setStatus("success");
        setFormData({ fullName: "", phone: "", email: "" });
      }, 1500);
      return;
    }

    setStatus("loading");
    try {
      const response = await fetch(scriptUrl, {
        method: "POST",
        mode: "no-cors", // Google Apps Script requires no-cors for simple POST or handles CORS via redirect
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // Since we use no-cors, we can't read the response body, 
      // but if it doesn't throw, it's usually sent.
      setStatus("success");
      setFormData({ fullName: "", phone: "", email: "" });
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
      setErrorMessage("Có lỗi xảy ra khi gửi thông tin. Vui lòng thử lại sau.");
    }
  };

  return (
    <section id="contact" className="py-24 bg-primary text-white px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <img 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7vOkP4_b-wV29Ni5TzPjZpTWdEkJeOoTolqCIGgvujnWbA--Fotufv6kumqU_DiA_iALKRAc-Y_VahtPO6LjNQgeACk0sELgu-fWFC_sPSrwtq5GW2hvJr99RDVufDcDXNS4RQCqBWGgV5A0NEW96T7urJokn03OkuOlLVKraCv7XpjXFGntYzPXEI-IIko9KdflevBfXwIU1LzJB7FOF4ozQivEs8g2l7l587f5A_AaAfFIr5fDm3VicxI9UkylfmkWzvfkMxGaH" 
          alt="Waves"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-headline text-5xl md:text-6xl font-bold mb-8 leading-tight">
              Đừng Bỏ Lỡ Cơ Hội<br />Đầu Tư Tốt Nhất
            </h2>
            <p className="text-white/70 text-xl mb-12 leading-relaxed max-w-lg">
              Đăng ký ngay để nhận trọn bộ tài liệu dự án, mặt bằng chi tiết và bảng giá suất nội bộ từ chủ đầu tư Vinhomes.
            </p>
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-secondary-container flex items-center justify-center text-primary shadow-lg">
                  <Phone size={32} />
                </div>
                <div>
                  <p className="text-sm text-white/60 font-semibold uppercase tracking-wider">Hotline Tư Vấn 24/7</p>
                  <p className="text-2xl font-bold">0356157788</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-secondary-container flex items-center justify-center text-primary shadow-lg">
                  <MessageSquare size={32} />
                </div>
                <div>
                  <p className="text-sm text-white/60 font-semibold uppercase tracking-wider">Zalo Hỗ Trợ</p>
                  <p className="text-2xl font-bold">0356157788</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl text-on-surface"
          >
            <h3 className="text-primary text-3xl font-bold mb-10 text-center">Nhận Bảng Giá & Tài Liệu</h3>
            
            {status === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h4 className="text-2xl font-bold text-primary mb-2">Đăng ký thành công!</h4>
                <p className="text-on-surface/70">Cảm ơn bạn đã quan tâm. Chúng tôi sẽ liên hệ lại sớm nhất.</p>
                <button 
                  onClick={() => setStatus("idle")}
                  className="mt-8 text-primary font-bold underline"
                >
                  Gửi lại yêu cầu khác
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary/70 uppercase tracking-wider ml-1">Họ và tên</label>
                  <input 
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-surface-container-high border-2 border-transparent focus:border-primary/20 rounded-xl p-4 outline-none transition-all text-lg" 
                    placeholder="Nguyễn Văn A" 
                    type="text" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary/70 uppercase tracking-wider ml-1">Số điện thoại</label>
                  <input 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-surface-container-high border-2 border-transparent focus:border-primary/20 rounded-xl p-4 outline-none transition-all text-lg" 
                    placeholder="090 000 0000" 
                    type="tel" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary/70 uppercase tracking-wider ml-1">Email</label>
                  <input 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-surface-container-high border-2 border-transparent focus:border-primary/20 rounded-xl p-4 outline-none transition-all text-lg" 
                    placeholder="example@gmail.com" 
                    type="email" 
                  />
                </div>
                
                {status === "error" && (
                  <p className="text-red-500 text-sm font-semibold">{errorMessage}</p>
                )}

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={status === "loading"}
                  className={`w-full bg-secondary text-white py-5 rounded-xl font-bold text-xl shadow-xl hover:bg-secondary/90 transition-colors mt-4 flex items-center justify-center gap-2 ${status === "loading" ? "opacity-70 cursor-not-allowed" : ""}`}
                  type="submit"
                >
                  {status === "loading" ? (
                    <>
                      <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ĐANG GỬI...
                    </>
                  ) : "ĐĂNG KÝ NGAY"}
                </motion.button>
                <p className="text-center text-sm text-outline italic mt-4">
                  Cam kết bảo mật thông tin khách hàng tuyệt đối.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-20 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="text-2xl font-bold uppercase tracking-widest">Vinhomes Cần Giờ</div>
            <p className="text-white/60 leading-relaxed text-lg">
              Thành phố lấn biển hiện đại bậc nhất khu vực, kiến tạo bởi tập đoàn Vingroup. Biểu tượng mới của sự thịnh vượng.
            </p>
          </div>
          
          <div className="space-y-6">
            <div className="font-bold uppercase text-sm tracking-widest text-secondary-container">Thông tin dự án</div>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/60 hover:text-white transition-colors text-lg">Về chúng tôi</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors text-lg">Đội ngũ chuyên gia</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors text-lg">Dự án đã triển khai</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <div className="font-bold uppercase text-sm tracking-widest text-secondary-container">Link nhanh</div>
            <ul className="space-y-4">
              <li><a href="#overview" className="text-white/60 hover:text-white transition-colors text-lg">Tiến độ dự án</a></li>
              <li><a href="#amenities" className="text-white/60 hover:text-white transition-colors text-lg">Chính sách ưu đãi</a></li>
              <li><a href="#contact" className="text-white/60 hover:text-white transition-colors text-lg">Đăng ký tham quan</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <div className="font-bold uppercase text-sm tracking-widest text-secondary-container">Liên hệ</div>
            <ul className="space-y-4 text-white/60 text-lg">
              <li className="flex items-center gap-3">
                <MapPin size={20} className="text-secondary-container" />
                Cần Thạnh, Cần Giờ, TP.HCM
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-secondary-container" />
                0356157788
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-secondary-container" />
                info@vinhomescangio.vn
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-white/40 text-sm">© 2024 Vinhomes Cần Giờ. All rights reserved.</div>
          <div className="flex gap-8">
            <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Bản đồ</a>
            <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Chính sách bảo mật</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Overview />
        <Location />
        <Amenities />
        <MasterPlan />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
