window.headerHTML = `
<header class="flex items-center justify-between px-8 py-4 bg-white/[0.02] border-b border-white/5 shrink-0">
    <div class="flex items-center gap-4">
        <button id="hamburgerBtn" class="hamburger-3d mobile-only" onclick="toggleMobileSidebar()">
            <span class="block w-5"></span>
            <span class="block w-5"></span>
            <span class="block w-5"></span>
        </button>
        <div class="flex items-center gap-4">
            <div class="flex items-center gap-2 text-white/40">
                <span class="material-symbols-outlined text-lg">signal_cellular_alt</span>
                <span class="text-xs font-arabic font-bold">NetTower Pro</span>
            </div>
        </div>
    </div>
    <div class="flex items-center gap-4">
        <button id="darkModeToggle" onclick="toggleDarkMode()" class="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <span class="material-symbols-outlined dark-mode-icon text-white/70 hidden">dark_mode</span>
            <span class="material-symbols-outlined light-mode-icon text-white/70">light_mode</span>
        </button>
    </div>
</header>
`;

window.sidebarHTML = `
<div id="sidebar" class="sidebar-detached rounded-3xl p-4 flex flex-col h-full w-[288px] shrink-0 overflow-y-auto no-scrollbar relative" style="width:288px">
    <button onclick="toggleMobileSidebar()" class="mobile-only absolute left-3 top-3 w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 hover:bg-white/20 transition-colors z-10">
        <span class="material-symbols-outlined text-white/70 text-lg">close</span>
    </button>
    <div class="flex items-center gap-3 mb-8 px-2 mt-1">
        <div class="brand-logo-3d">
            <span class="material-symbols-outlined shield-bg">signal_cellular_alt</span>
            <span class="material-symbols-outlined main-icon">settings_ethernet</span>
        </div>
        <h1 class="text-xl font-black font-display text-white tracking-tight">
            <span class="text-royal-sky">Net</span>
            <span class="text-white/80">Tower</span>
        </h1>
    </div>

    <div class="flex flex-col gap-1.5 flex-1">
        <a href="index.html" class="nav-btn-3d btn-cyan"><span class="material-symbols-outlined text-cyan-400 text-2xl">dashboard</span><span class="text-sm font-arabic font-bold">لوحة التحكم</span></a>
        <div class="flex flex-col gap-0.5">
            <a href="#" onclick="toggleSubscribersSubmenu(); return false;" class="nav-btn-3d btn-blue"><span class="material-symbols-outlined text-blue-400 text-2xl">people</span><span class="text-sm font-arabic font-bold">المشتركون</span><span class="material-symbols-outlined mr-auto text-white/40 text-lg">expand_more</span></a>
            <div id="subscribers-submenu" class="hidden flex flex-col gap-0.5 pr-4">
                <a href="customers.html" class="nav-btn-3d !p-3 !gap-3 !rounded-xl text-sm"><span class="material-symbols-outlined text-blue-400/70 text-xl">group</span><span class="text-xs font-arabic font-bold">عرض المشتركين</span></a>
                <a href="add_customer.html" class="nav-btn-3d !p-3 !gap-3 !rounded-xl text-sm"><span class="material-symbols-outlined text-blue-400/70 text-xl">person_add</span><span class="text-xs font-arabic font-bold">إضافة مشترك</span></a>
            </div>
        </div>
        <a href="sales.html" class="nav-btn-3d btn-green"><span class="material-symbols-outlined text-green-400 text-2xl">whatsapp</span><span class="text-sm font-arabic font-bold">واتساب</span></a>
        <a href="add_sale.html" class="nav-btn-3d btn-amber"><span class="material-symbols-outlined text-amber-400 text-2xl">account_balance_wallet</span><span class="text-sm font-arabic font-bold">الصندوق المالي</span></a>
        <div class="flex flex-col gap-0.5">
            <a href="#" onclick="toggleReportsSubmenu(); return false;" class="nav-btn-3d btn-amber"><span class="material-symbols-outlined text-amber-400 text-2xl">assessment</span><span class="text-sm font-arabic font-bold">التقارير</span><span class="material-symbols-outlined mr-auto text-white/40 text-lg">expand_more</span></a>
            <div id="reports-submenu" class="hidden flex flex-col gap-0.5 pr-4">
                <a href="reports.html" class="nav-btn-3d !p-3 !gap-3 !rounded-xl text-sm"><span class="material-symbols-outlined text-amber-400/70 text-xl">summarize</span><span class="text-xs font-arabic font-bold">التقارير</span></a>
                <a href="daily_payments_report.html" class="nav-btn-3d !p-3 !gap-3 !rounded-xl text-sm"><span class="material-symbols-outlined text-amber-400/70 text-xl">today</span><span class="text-xs font-arabic font-bold">تقرير الدفعات اليومي</span></a>
                <a href="monthly_payments_report.html" class="nav-btn-3d !p-3 !gap-3 !rounded-xl text-sm"><span class="material-symbols-outlined text-amber-400/70 text-xl">calendar_month</span><span class="text-xs font-arabic font-bold">تقرير الدفعات الشهري</span></a>
                <a href="daily_sales_report.html" class="nav-btn-3d !p-3 !gap-3 !rounded-xl text-sm"><span class="material-symbols-outlined text-amber-400/70 text-xl">bar_chart</span><span class="text-xs font-arabic font-bold">تقرير المبيعات اليومي</span></a>
                <a href="monthly_sales_report.html" class="nav-btn-3d !p-3 !gap-3 !rounded-xl text-sm"><span class="material-symbols-outlined text-amber-400/70 text-xl">stacked_bar_chart</span><span class="text-xs font-arabic font-bold">تقرير المبيعات الشهري</span></a>
                <a href="daily_dues_report.html" class="nav-btn-3d !p-3 !gap-3 !rounded-xl text-sm"><span class="material-symbols-outlined text-amber-400/70 text-xl">due</span><span class="text-xs font-arabic font-bold">تقرير الاستحقاقات اليومي</span></a>
                <a href="monthly_dues_report.html" class="nav-btn-3d !p-3 !gap-3 !rounded-xl text-sm"><span class="material-symbols-outlined text-amber-400/70 text-xl">date_range</span><span class="text-xs font-arabic font-bold">تقرير الاستحقاقات الشهري</span></a>
            </div>
        </div>
        <a href="archive.html" class="nav-btn-3d btn-teal"><span class="material-symbols-outlined text-teal-400 text-2xl">archive</span><span class="text-sm font-arabic font-bold">الأرشيف</span></a>
        <a href="installments.html" class="nav-btn-3d btn-purple"><span class="material-symbols-outlined text-purple-400 text-2xl">notifications</span><span class="text-sm font-arabic font-bold">الإشعارات</span></a>
        <a href="settings.html" class="nav-btn-3d btn-magenta"><span class="material-symbols-outlined text-pink-400 text-2xl">settings</span><span class="text-sm font-arabic font-bold">الإعدادات</span></a>
    </div>

    <div class="mt-auto pt-4 border-t border-white/10">
        <button onclick="logout()" class="nav-btn-3d w-full btn-red">
            <span class="material-symbols-outlined text-red-400 text-2xl">logout</span>
            <span class="text-sm font-arabic font-bold">تسجيل الخروج</span>
        </button>
    </div>
</div>
`;
