# Main Layout - Ecommerce

Layout chính cho ứng dụng ecommerce với header, navigation và footer hoàn chỉnh.

## 🚀 **Tính năng chính**

### Header Component

- ✅ **Responsive Design**: Hoạt động tốt trên desktop, tablet và mobile
- ✅ **Navigation Menu**: Menu chính với icon và active state
- ✅ **Search Bar**: Tìm kiếm sản phẩm với suggestion
- ✅ **User Authentication**: Dropdown menu cho user đã đăng nhập
- ✅ **Shopping Cart**: Icon giỏ hàng với badge số lượng
- ✅ **Wishlist**: Danh sách yêu thích
- ✅ **Mobile Menu**: Hamburger menu cho mobile
- ✅ **Dark Mode**: Hỗ trợ chế độ tối/sáng

### NavHorizontal Component

- ✅ **Categories Dropdown**: Menu danh mục sản phẩm
- ✅ **Contact Info**: Hotline và thông tin vận chuyển
- ✅ **Responsive**: Chỉ hiển thị trên desktop (lg+)

### Layout System

- ✅ **Header**: Sticky header với backdrop blur
- ✅ **Main Content**: Area chính với proper spacing
- ✅ **Footer**: Footer với thông tin công ty và liên kết

## 📦 **Cách sử dụng**

### Sử dụng Layout cơ bản

```tsx
import Layout from "./layouts/main";

function App() {
  return (
    <Layout>
      <YourPageContent />
    </Layout>
  );
}
```

### Sử dụng riêng lẻ các component

```tsx
import { Header, Main, NavHorizontal } from "./layouts/main";

function CustomLayout() {
  return (
    <div>
      <Header />
      <NavHorizontal />
      <Main>
        <YourContent />
      </Main>
    </div>
  );
}
```

### Tùy chỉnh Navigation

```tsx
// src/layouts/main/config-navigation.tsx
export const mainNavigation = [
  {
    title: "Trang chủ",
    path: "/",
    icon: <HomeIcon />,
  },
  {
    title: "Sản phẩm",
    path: "/products",
    icon: <ShopIcon />,
  },
  // Thêm navigation items khác...
];
```

## 🎨 **Customization**

### Theme Integration

Layout tích hợp đầy đủ với theme system:

```tsx
// Sử dụng CSS variables
className = "bg-primary-600 text-white hover:bg-primary-700";

// Dark mode support
className = "dark:bg-gray-800 dark:text-white";
```

### Container Sizes

```tsx
// Header sử dụng container 2xl
<Container size="2xl">

// Có thể thay đổi cho các section khác
<Container size="xl" padding="lg" responsive>
```

### Responsive Breakpoints

- **Mobile**: < 768px (md)
- **Tablet**: 768px - 1024px (md - lg)
- **Desktop**: 1024px+ (lg+)
- **Large Desktop**: 1280px+ (xl+)

## 🔧 **Configuration**

### Header Heights

```tsx
// config-global.ts
export const HEADER = {
  H_MOBILE: 64, // Mobile header height
  H_DESKTOP: 80, // Desktop header height
  H_DESKTOP_OFFSET: 64, // Offset for sticky positioning
};
```

### Navigation Items

```tsx
// config-navigation.tsx
export const mainNavigation = [...];
export const userMenuItems = [...];
export const categories = [...];
```

## 📱 **Mobile Features**

### Mobile Menu

- Hamburger button trên mobile
- Slide-in navigation với smooth animation
- Search bar riêng cho mobile
- Auth buttons cho mobile users

### Touch Optimization

- Touch-friendly button sizes (44px minimum)
- Proper spacing for finger navigation
- Swipe-friendly interactions

## 🛠 **Dependencies**

- **React Router**: Navigation và routing
- **Tailwind CSS**: Styling và responsive
- **Headless UI**: Accessible components (optional)
- **Auth Context**: User authentication
- **Container Component**: Layout container

## 📊 **Performance**

### Optimizations

- ✅ **Lazy Loading**: Icons và images
- ✅ **Memo Components**: Prevent unnecessary re-renders
- ✅ **Backdrop Blur**: Modern browser features
- ✅ **Smooth Transitions**: 60fps animations
- ✅ **Tree Shaking**: Import only what's needed

### Bundle Size

- Header: ~8KB gzipped
- Navigation: ~3KB gzipped
- Icons: ~2KB gzipped (SVG)

## 🎯 **SEO & Accessibility**

### Accessibility Features

- ✅ **Keyboard Navigation**: Tab support
- ✅ **Screen Reader**: ARIA labels
- ✅ **Focus Management**: Visible focus states
- ✅ **Color Contrast**: WCAG compliant
- ✅ **Touch Targets**: 44px minimum

### SEO Optimization

- ✅ **Semantic HTML**: Proper heading structure
- ✅ **Meta Tags**: Ready for meta insertion
- ✅ **Structured Data**: Schema.org ready
- ✅ **Loading Performance**: Fast initial paint

## 🔄 **Integration Examples**

### Với Redux Cart

```tsx
import { useSelector } from "react-redux";

const cartItemsCount = useSelector((state) => state.cart.items.length);

// Update cart badge in header
<span className="cart-badge">{cartItemsCount}</span>;
```

### Với Authentication

```tsx
import { useContext } from "react";
import { AuthContext } from "../../auth/jwt";

const { user, logout } = useContext(AuthContext);
// Header tự động hiển thị user menu hoặc login buttons
```

### Với Search

```tsx
const handleSearch = (query: string) => {
  navigate(`/search?q=${encodeURIComponent(query)}`);
};
```

## 🚀 **Future Enhancements**

- [ ] **Mega Menu**: Category mega menu với images
- [ ] **Search Suggestions**: Autocomplete search
- [ ] **Recently Viewed**: User browsing history
- [ ] **Notifications**: User notifications bell
- [ ] **Multi-language**: i18n support
- [ ] **PWA**: Progressive Web App features

## 🐛 **Troubleshooting**

### Common Issues

**Issue**: Mobile menu không đóng khi navigate

```tsx
// Solution: useEffect in header.tsx đã handle case này
useEffect(() => {
  setIsMobileMenuOpen(false);
}, [location.pathname]);
```

**Issue**: Dropdown bị cắt ở edge màn hình

```tsx
// Solution: Sử dụng dynamic positioning
className = "absolute right-0 mt-2 w-48 ...";
```

**Issue**: Header bị transparent trên một số background

```tsx
// Solution: Sử dụng backdrop-blur với fallback
className = "bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60";
```
