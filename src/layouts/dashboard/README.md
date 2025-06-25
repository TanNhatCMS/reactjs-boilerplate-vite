# 🏗️ Dashboard Layout System

Hệ thống layout chính cho dashboard của ứng dụng, cung cấp cấu trúc giao diện linh hoạt với nhiều chế độ hiển thị khác nhau. Layout này hỗ trợ responsive design và tích hợp với hệ thống settings để thay đổi giao diện động.

## 📁 Cấu trúc thư mục

```
dashboard/
├── config-navigation.tsx    # Cấu hình navigation menu (295 lines)
├── header.tsx              # Header component chính (120 lines)
├── index.ts               # Export chính
├── layout.tsx             # Layout container chính (86 lines)
├── main.tsx               # Main content area (66 lines)
├── nav-horizontal.tsx     # Navigation ngang (54 lines)
├── nav-mini.tsx           # Navigation mini/collapsed (60 lines)
└── nav-vertical.tsx       # Navigation dọc (106 lines)
```

## 🎯 Chức năng chính

### **Adaptive Layout System**

Dashboard hỗ trợ **3 chế độ layout** dựa trên settings:

1. **🔹 Vertical Layout** (Mặc định)
   - Sidebar navigation dọc bên trái
   - Width: 280px (`NAV.W_VERTICAL`)
   - Responsive drawer trên mobile

2. **🔸 Horizontal Layout**
   - Navigation ngang dưới header
   - Tiết kiệm không gian dọc
   - Phù hợp với màn hình rộng

3. **🔹 Mini Layout**
   - Sidebar thu gọn chỉ hiện icons
   - Width: 88px (`NAV.W_MINI`)
   - Hover để xem full menu

## 🧩 Components chi tiết

### 1. **`layout.tsx`** - Layout Container chính

**Responsibility**: Điều phối và render layout dựa trên settings

```tsx
export default function DashboardLayout({ children }: Props) {
  const settings = useSettingsContext();
  const lgUp = useResponsive("up", "lg");
  const nav = useBoolean();

  const isHorizontal = settings.themeLayout === "horizontal";
  const isMini = settings.themeLayout === "mini";

  // Conditional rendering dựa trên layout mode
  if (isHorizontal) {
    /* Horizontal layout */
  }
  if (isMini) {
    /* Mini layout */
  }
  return /* Default vertical layout */;
}
```

**Key Features**:

- Responsive behavior với breakpoint `lg` (1200px)
- Auto-switching giữa drawer (mobile) và sidebar (desktop)
- Integration với Settings Context

### 2. **`header.tsx`** - Header Component

**Dimensions**:

- Mobile: `64px` height
- Desktop: `80px` height
- Desktop offset: `64px` height (khi scroll)

**Features**:

- **Adaptive width**: Tự động điều chỉnh theo navigation width
- **Blur background**: Sử dụng `bgBlur()` utility
- **Responsive content**: Logo và menu button thay đổi theo breakpoint
- **Header tools**: Search, notifications, settings, account

```tsx
// Adaptive width calculation
...(lgUp && {
  width: `calc(100% - ${NAV.W_VERTICAL + 1}px)`, // Vertical: 279px
  ...(isNavMini && {
    width: `calc(100% - ${NAV.W_MINI + 1}px)`,   // Mini: 87px
  }),
  ...(isNavHorizontal && {
    width: 1, // Full width
  }),
})
```

**Header Tools** (từ `_common`):

- `Searchbar`: Tìm kiếm toàn cục
- `LanguagePopover`: Chuyển đổi ngôn ngữ
- `NotificationsPopover`: Thông báo (+32 badge)
- `ContactsPopover`: Danh bạ liên hệ
- `SettingsButton`: Mở settings drawer
- `AccountPopover`: Menu tài khoản người dùng

### 3. **`main.tsx`** - Main Content Area

**Responsibility**: Container cho nội dung chính của pages

```tsx
// Spacing constants
const SPACING = 8;

// Responsive padding calculation
py: `${HEADER.H_MOBILE + SPACING}px`,        // Mobile: 72px
py: `${HEADER.H_DESKTOP + SPACING}px`,       // Desktop: 88px
width: `calc(100% - ${NAV.W_VERTICAL}px)`,   // Vertical: calc(100% - 280px)
width: `calc(100% - ${NAV.W_MINI}px)`,       // Mini: calc(100% - 88px)
```

**Features**:

- Auto-adjust width theo navigation mode
- Responsive padding dựa trên header height
- Support cho horizontal layout (full width)

### 4. **Navigation Components**

#### **`nav-vertical.tsx`** - Sidebar Navigation dọc

**Features**:

- **Fixed positioning** trên desktop (lg+)
- **Drawer overlay** trên mobile
- **Auto-close** khi navigate (mobile)
- **Role-based menu**: Hiển thị menu theo user role

**Components**:

- `Logo`: Brand logo
- `NavSectionVertical`: Menu items với nested support
- `NavUpgrade`: Upgrade promotion section
- `NavToggleButton`: Nút thu gọn/mở rộng

#### **`nav-horizontal.tsx`** - Navigation ngang

**Features**:

- **AppBar positioning**: Dưới header (`top: HEADER.H_DESKTOP_OFFSET`)
- **Blur background**: Transparent với blur effect
- **Memo optimization**: Sử dụng `memo()` để tối ưu performance
- **NavSectionHorizontal**: Menu layout ngang

#### **`nav-mini.tsx`** - Navigation mini

**Features**:

- **Icon-only display**: Chỉ hiển thị icons
- **Fixed positioning**: Width 88px
- **Compact logo**: Logo size nhỏ gọn
- **NavSectionMini**: Component đặc biệt cho mini mode

### 5. **`config-navigation.tsx`** - Navigation Configuration

**Structure**: Cấu hình menu theo dạng nested object

```tsx
export function useNavData() {
  const data = useMemo(
    () => [
      // OVERVIEW Section
      {
        subheader: t("overview"),
        items: [
          {
            title: t("app"),
            path: paths.dashboard.root,
            icon: ICONS.dashboard,
          },
          {
            title: t("ecommerce"),
            path: paths.dashboard.general.ecommerce,
            icon: ICONS.ecommerce,
          },
          // ...
        ],
      },

      // MANAGEMENT Section
      {
        subheader: t("management"),
        items: [
          // USER - với children nested
          {
            title: t("user"),
            path: paths.dashboard.user.root,
            icon: ICONS.user,
            children: [
              { title: t("profile"), path: paths.dashboard.user.root },
              { title: t("list"), path: paths.dashboard.user.list },
              // ...
            ],
          },
          // ...
        ],
      },
    ],
    [t]
  );
}
```

**Menu Categories**:

#### **📊 OVERVIEW**

- **App**: Dashboard chính
- **E-commerce**: Analytics bán hàng
- **Analytics**: Báo cáo thống kê
- **Banking**: Quản lý tài chính
- **Booking**: Đặt chỗ/lịch hẹn
- **File**: Quản lý file

#### **⚙️ MANAGEMENT**

- **User**: CRUD users với 6 sub-pages
- **Product**: CRUD sản phẩm với 4 sub-pages
- **Order**: Quản lý đơn hàng
- **Invoice**: Hóa đơn và thanh toán
- **Blog**: Quản lý bài viết
- **Job**: Tuyển dụng và việc làm
- **Tour**: Du lịch và tour
- **File Manager**: Quản lý file nâng cao
- **Mail**: Hệ thống email (+32 unread badge)
- **Chat**: Tin nhắn real-time
- **Calendar**: Lịch và sự kiện
- **Kanban**: Quản lý dự án

#### **🔧 DEMO CASES**

- **Role-based items**: Menu theo quyền (`admin`, `manager`)
- **Multi-level menus**: Menu 3 cấp (nested)
- **Disabled items**: Menu không khả dụng
- **Labeled items**: Menu với badge/label
- **External links**: Link ra ngoài
- **Caption items**: Menu với mô tả

**Advanced Features**:

- **Internationalization**: Tích hợp với `useLocales()`
- **Role-based access**: `roles: ['admin', 'manager']`
- **Dynamic icons**: SVG icons từ `/assets/icons/navbar/`
- **Labels & badges**: Thông báo số lượng
- **External links**: Mở tab mới
- **Multi-level nesting**: Hỗ trợ 3+ cấp menu

## 📐 Layout Constants

```tsx
// src/layouts/config-layout.ts
export const HEADER = {
  H_MOBILE: 64, // Header height mobile
  H_DESKTOP: 80, // Header height desktop
  H_DESKTOP_OFFSET: 64, // Header height khi scroll
};

export const NAV = {
  W_VERTICAL: 280, // Sidebar width
  W_MINI: 88, // Mini sidebar width
};
```

## 🎨 Responsive Behavior

### **Desktop (lg+: ≥1200px)**

```tsx
// Vertical Layout
├── Header (width: calc(100% - 281px))
├── NavVertical (fixed, width: 280px)
└── Main (width: calc(100% - 280px))

// Horizontal Layout
├── Header (full width)
├── NavHorizontal (full width, below header)
└── Main (full width)

// Mini Layout
├── Header (width: calc(100% - 89px))
├── NavMini (fixed, width: 88px)
└── Main (width: calc(100% - 88px))
```

### **Mobile (<1200px)**

```tsx
// All layouts
├── Header (full width)
├── NavVertical (drawer overlay)
└── Main (full width)
```

## 🔗 Integration với hệ thống

### **Settings Integration**

```tsx
const settings = useSettingsContext();
const isHorizontal = settings.themeLayout === "horizontal";
const isMini = settings.themeLayout === "mini";
```

### **Authentication Integration**

```tsx
const { user } = useMockedUser();
config={{ currentRole: user?.role || 'admin' }}
```

### **Routing Integration**

```tsx
const pathname = usePathname();
// Auto-close mobile nav khi navigate
useEffect(() => {
  if (openNav) onCloseNav();
}, [pathname]);
```

### **Localization Integration**

```tsx
const { t } = useLocales();
title: t('user'),  // Multi-language support
```

## ⚡ Performance Optimizations

1. **Memoization**: `useMemo()` cho navigation data
2. **React.memo**: NavHorizontal component
3. **Conditional rendering**: Chỉ render nav component cần thiết
4. **Responsive hooks**: `useResponsive()` để tối ưu breakpoint
5. **Auto-close mobile nav**: Giảm memory leak

## 🛠️ Customization

### **Thêm menu item mới**:

1. **Update navigation config**:

```tsx
// config-navigation.tsx
{
  title: t('new_feature'),
  path: paths.dashboard.newFeature,
  icon: ICONS.newIcon,
  children: [
    { title: t('list'), path: paths.dashboard.newFeature.list },
    { title: t('create'), path: paths.dashboard.newFeature.new },
  ],
}
```

2. **Add new icon**:

```tsx
const ICONS = {
  // existing icons...
  newIcon: icon("ic_new_icon"), // /assets/icons/navbar/ic_new_icon.svg
};
```

3. **Update paths**:

```tsx
// src/routes/paths.ts
export const paths = {
  dashboard: {
    // existing paths...
    newFeature: {
      root: "/dashboard/new-feature",
      list: "/dashboard/new-feature/list",
      new: "/dashboard/new-feature/new",
    },
  },
};
```

### **Tùy chỉnh layout dimensions**:

```tsx
// config-layout.ts
export const NAV = {
  W_VERTICAL: 320, // Increase sidebar width
  W_MINI: 100, // Increase mini width
};
```

Dashboard Layout System này cung cấp một kiến trúc layout linh hoạt, responsive và có thể tùy chỉnh cao cho các ứng dụng admin/dashboard phức tạp!
