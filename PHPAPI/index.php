<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Inter', sans-serif;
        }

        /* Custom scrollbar for a cleaner look */
        ::-webkit-scrollbar {
            width: 6px;
            height: 6px;
        }

        ::-webkit-scrollbar-track {
            background: transparent;
        }

        ::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
        }
    </style>
</head>

<body class="bg-slate-50 text-slate-800 antialiased selection:bg-blue-200">
    <div class="flex h-screen overflow-hidden">

        <!-- Sidebar -->
        <aside class="w-64 bg-[#1e293b] text-slate-300 flex flex-col shadow-xl z-20 transition-all duration-300">
            <!-- Logo Section -->
            <div class="flex items-center justify-center h-20 border-b border-slate-700/50">
                <div class="flex items-center gap-3">
                    <div
                        class="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <i class="fas fa-layer-group text-white text-lg"></i>
                    </div>
                    <h2 class="text-xl font-bold text-white tracking-wide">Admin Panel</h2>
                </div>
            </div>

            <!-- Navigation Links -->
            <div class="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                <p class="px-4 text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Menu Quản Lý</p>

                <?php $currentPage = $_REQUEST['page'] ?? 'home'; ?>

                <a href="index.php"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 <?= $currentPage == 'home' ? 'bg-blue-500/10 text-blue-400 font-medium' : 'hover:bg-slate-800/50 hover:text-white' ?>">
                    <i
                        class="fas fa-home w-5 text-center <?= $currentPage == 'home' ? 'text-blue-400' : 'text-slate-400' ?>"></i>
                    <span>Tổng quan (Home)</span>
                </a>

                <a href="index.php?page=banner"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 <?= $currentPage == 'banner' ? 'bg-blue-500/10 text-blue-400 font-medium' : 'hover:bg-slate-800/50 hover:text-white' ?>">
                    <i
                        class="fas fa-image w-5 text-center <?= $currentPage == 'banner' ? 'text-blue-400' : 'text-slate-400' ?>"></i>
                    <span>Banner</span>
                </a>

                <a href="index.php?page=brand"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 <?= $currentPage == 'brand' ? 'bg-blue-500/10 text-blue-400 font-medium' : 'hover:bg-slate-800/50 hover:text-white' ?>">
                    <i
                        class="fas fa-tags w-5 text-center <?= $currentPage == 'brand' ? 'text-blue-400' : 'text-slate-400' ?>"></i>
                    <span>Thương hiệu</span>
                </a>

                <a href="index.php?page=category"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 <?= $currentPage == 'category' ? 'bg-blue-500/10 text-blue-400 font-medium' : 'hover:bg-slate-800/50 hover:text-white' ?>">
                    <i
                        class="fas fa-list-alt w-5 text-center <?= $currentPage == 'category' ? 'text-blue-400' : 'text-slate-400' ?>"></i>
                    <span>Danh mục</span>
                </a>

                <a href="index.php?page=product"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 <?= $currentPage == 'product' ? 'bg-blue-500/10 text-blue-400 font-medium' : 'hover:bg-slate-800/50 hover:text-white' ?>">
                    <i
                        class="fas fa-box-open w-5 text-center <?= $currentPage == 'product' ? 'text-blue-400' : 'text-slate-400' ?>"></i>
                    <span>Sản phẩm</span>
                </a>

                <a href="index.php?page=order"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 <?= $currentPage == 'order' ? 'bg-emerald-500/10 text-emerald-400 font-medium' : 'hover:bg-slate-800/50 hover:text-white' ?>">
                    <i
                        class="fas fa-shopping-cart w-5 text-center <?= $currentPage == 'order' ? 'text-emerald-400' : 'text-slate-400' ?>"></i>
                    <span>Đơn hàng</span>
                </a>

                <p class="px-4 text-xs font-semibold text-slate-500 uppercase tracking-widest mt-6 mb-3">Nội dung &
                    Tương tác</p>

                <a href="index.php?page=post"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 <?= $currentPage == 'post' ? 'bg-blue-500/10 text-blue-400 font-medium' : 'hover:bg-slate-800/50 hover:text-white' ?>">
                    <i
                        class="fas fa-newspaper w-5 text-center <?= $currentPage == 'post' ? 'text-blue-400' : 'text-slate-400' ?>"></i>
                    <span>Bài viết</span>
                </a>

                <a href="index.php?page=topic"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 <?= $currentPage == 'topic' ? 'bg-blue-500/10 text-blue-400 font-medium' : 'hover:bg-slate-800/50 hover:text-white' ?>">
                    <i
                        class="fas fa-folder-open w-5 text-center <?= $currentPage == 'topic' ? 'text-blue-400' : 'text-slate-400' ?>"></i>
                    <span>Chủ đề</span>
                </a>

                <a href="index.php?page=menu"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 <?= $currentPage == 'menu' ? 'bg-blue-500/10 text-blue-400 font-medium' : 'hover:bg-slate-800/50 hover:text-white' ?>">
                    <i
                        class="fas fa-bars w-5 text-center <?= $currentPage == 'menu' ? 'text-blue-400' : 'text-slate-400' ?>"></i>
                    <span>Menu / Điều hướng</span>
                </a>

                <a href="index.php?page=contact"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 <?= $currentPage == 'contact' ? 'bg-blue-500/10 text-blue-400 font-medium' : 'hover:bg-slate-800/50 hover:text-white' ?>">
                    <i
                        class="fas fa-envelope w-5 text-center <?= $currentPage == 'contact' ? 'text-blue-400' : 'text-slate-400' ?>"></i>
                    <span>Liên hệ</span>
                </a>

                <p class="px-4 text-xs font-semibold text-slate-500 uppercase tracking-widest mt-6 mb-3">Cấu hình hệ
                    thống</p>

                <a href="index.php?page=user"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 <?= $currentPage == 'user' ? 'bg-purple-500/10 text-purple-400 font-medium' : 'hover:bg-slate-800/50 hover:text-white' ?>">
                    <i
                        class="fas fa-users w-5 text-center <?= $currentPage == 'user' ? 'text-purple-400' : 'text-slate-400' ?>"></i>
                    <span>Thành viên</span>
                </a>

                <a href="index.php?page=migrations"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 <?= $currentPage == 'migrations' ? 'bg-amber-500/10 text-amber-500 font-medium' : 'hover:bg-slate-800/50 hover:text-white' ?>">
                    <i
                        class="fa-solid fa-database w-5 text-center <?= $currentPage == 'migrations' ? 'text-amber-500' : 'text-slate-400' ?>"></i>
                    <span>Tạo CSDL (Migrations)</span>
                </a>

                <a href="index.php?page=seeder"
                    class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 <?= $currentPage == 'seeder' ? 'bg-amber-500/10 text-amber-500 font-medium' : 'hover:bg-slate-800/50 hover:text-white' ?>">
                    <i
                        class="fas fa-seedling w-5 text-center <?= $currentPage == 'seeder' ? 'text-amber-500' : 'text-slate-400' ?>"></i>
                    <span>Sinh dữ liệu mẫu</span>
                </a>
            </div>

            <!-- User Profile (Bottom) -->
            <div class="p-4 border-t border-slate-700/50">
                <div
                    class="flex items-center gap-3 px-4 py-2 rounded-lg bg-slate-800/30 border border-slate-700/50 cursor-pointer hover:bg-slate-700/50 transition-colors">
                    <img src="https://ui-avatars.com/api/?name=Admin&background=3b82f6&color=fff" alt="Admin"
                        class="w-8 h-8 rounded-full shadow-sm">
                    <div class="flex-1 min-w-0">
                        <p class="text-sm font-medium text-white truncate">Administrator</p>
                        <p class="text-xs text-slate-400 truncate">Quản trị viên</p>
                    </div>
                </div>
            </div>
        </aside>

        <!-- Main Content Area -->
        <div class="flex-1 flex flex-col h-screen overflow-hidden bg-slate-50/50">

            <!-- Header -->
            <header
                class="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 shadow-sm z-10 sticky top-0">
                <div class="flex items-center gap-4">
                    <h1 class="text-2xl font-bold text-slate-800 tracking-tight capitalize">
                        <?php
                        $titleMapping = [
                            'home' => 'Tổng quan hệ thống',
                            'banner' => 'Quản lý Banner',
                            'brand' => 'Quản lý Thương hiệu',
                            'category' => 'Quản lý Danh mục',
                            'order' => 'Quản lý Đơn hàng',
                            'contact' => 'Quản lý Liên hệ',
                            'menu' => 'Quản lý Menu',
                            'post' => 'Quản lý Bài viết',
                            'product' => 'Quản lý Sản phẩm',
                            'topic' => 'Quản lý Chủ đề',
                            'user' => 'Quản lý Thành viên',
                            'migrations' => 'Khởi tạo Cơ sở dữ liệu',
                            'seeder' => 'Sinh dữ liệu mẫu',
                        ];
                        echo $titleMapping[$currentPage] ?? 'Trang Quản Trị';
                        ?>
                    </h1>
                </div>

                <div class="flex items-center gap-6">
                    <div class="relative hidden md:block">
                        <i class="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
                        <input type="text" placeholder="Tìm kiếm nhanh..."
                            class="w-64 pl-10 pr-4 py-2 rounded-full border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm">
                    </div>

                    <div class="flex items-center gap-4">
                        <button
                            class="relative p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 focus:outline-none transition-colors rounded-full">
                            <i class="far fa-bell text-xl"></i>
                            <span
                                class="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <button
                            class="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 focus:outline-none transition-colors rounded-full">
                            <i class="fas fa-cog text-xl"></i>
                        </button>
                    </div>
                </div>
            </header>

            <!-- Main Scrollable Content -->
            <main class="flex-1 overflow-y-auto p-8">
                <div class="max-w-[1600px] mx-auto">
                    <!-- Dynamic Page Content -->
                    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 min-h-[calc(100vh-12rem)]">
                        <?php
                        if (file_exists("pages/" . $currentPage . ".php")) {
                            require_once("pages/" . $currentPage . ".php");
                        } else {
                            echo '<div class="flex flex-col items-center justify-center h-full min-h-[400px] text-slate-400">';
                            echo '<div class="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100">';
                            echo '<i class="fas fa-file-code text-4xl text-slate-300"></i>';
                            echo '</div>';
                            echo '<h2 class="text-2xl font-bold text-slate-600 mb-2">Đang phát triển</h2>';
                            echo '<p class="text-slate-400 mb-6">Trang này chưa có giao diện hoặc file đang lỗi.</p>';
                            echo '<code class="bg-slate-100 text-slate-500 px-4 py-2 rounded-lg text-sm border border-slate-200">pages/' . htmlspecialchars($currentPage) . '.php</code>';
                            echo '</div>';
                        }
                        ?>
                    </div>
                </div>
            </main>

        </div>
    </div>
</body>

</html>