# Image Component - Hướng dẫn sử dụng

Component Image tối ưu với nhiều tính năng nâng cao cho React/TypeScript.

## Tính năng chính

- ✨ **Lazy Loading**: Tải ảnh khi cần thiết để tối ưu performance
- 🖼️ **Placeholder & Fallback**: Hỗ trợ ảnh placeholder và fallback khi lỗi
- 📱 **Responsive**: Tự động thích ứng với mọi thiết bị
- 🎨 **Nhiều Variants**: Size, aspect ratio, rounded, shadow...
- ⚡ **Performance**: Intersection Observer, lazy loading tối ưu
- 🎭 **Effects**: Blur, zoom, overlay, animations
- 🔧 **TypeScript**: Type safety hoàn chỉn
- ♿ **Accessibility**: Tuân thủ chuẩn a11y

## Import

```tsx
import { Image } from "@/components/image";
import type { ImageProps } from "@/components/image";
```

## Cách sử dụng cơ bản

### Ảnh đơn giản

```tsx
<Image src="/path/to/image.jpg" alt="Mô tả ảnh" />
```

### Với placeholder và fallback

```tsx
<Image
  src="/path/to/image.jpg"
  alt="Ảnh sản phẩm"
  placeholder="/images/placeholder.jpg"
  fallback="/images/error.jpg"
/>
```

## Size Variants

```tsx
{/* Các size có sẵn */}
<Image src="..." alt="..." size="xs" />    {/* 32x32px */}
<Image src="..." alt="..." size="sm" />    {/* 48x48px */}
<Image src="..." alt="..." size="md" />    {/* 64x64px */}
<Image src="..." alt="..." size="lg" />    {/* 96x96px */}
<Image src="..." alt="..." size="xl" />    {/* 128x128px */}
<Image src="..." alt="..." size="full" />  {/* 100% width/height */}
```

## Aspect Ratio

```tsx
{/* Tỉ lệ có sẵn */}
<Image src="..." alt="..." aspectRatio="square" />     {/* 1:1 */}
<Image src="..." alt="..." aspectRatio="video" />      {/* 16:9 */}
<Image src="..." alt="..." aspectRatio="portrait" />   {/* 3:4 */}
<Image src="..." alt="..." aspectRatio="landscape" />  {/* 4:3 */}
<Image src="..." alt="..." aspectRatio="wide" />       {/* 21:9 */}

{/* Tỉ lệ custom */}
<Image
  src="..."
  alt="..."
  customAspectRatio="5/3"
/>
```

## Rounded & Shadow

```tsx
{/* Bo tròn */}
<Image src="..." alt="..." rounded="sm" />
<Image src="..." alt="..." rounded="md" />
<Image src="..." alt="..." rounded="lg" />
<Image src="..." alt="..." rounded="xl" />
<Image src="..." alt="..." rounded="full" />  {/* Circle */}

{/* Đổ bóng */}
<Image src="..." alt="..." shadow="sm" />
<Image src="..." alt="..." shadow="md" />
<Image src="..." alt="..." shadow="lg" />
<Image src="..." alt="..." shadow="xl" />
```

## Object Fit

```tsx
<Image src="..." alt="..." objectFit="cover" />      {/* Default */}
<Image src="..." alt="..." objectFit="contain" />
<Image src="..." alt="..." objectFit="fill" />
<Image src="..." alt="..." objectFit="none" />
<Image src="..." alt="..." objectFit="scale-down" />
```

## Effects

### Zoom on Hover

```tsx
<Image src="..." alt="..." zoomOnHover={true} />
```

### Overlay

```tsx
<Image
  src="..."
  alt="..."
  overlay={true}
  overlayColor="black"
  overlayOpacity={0.5}
/>
```

### Blur Loading

```tsx
<Image
  src="..."
  alt="..."
  blur={true}           {/* Blur khi loading */}
  fadeIn={true}         {/* Fade in khi load xong */}
  animationDuration={500}
/>
```

## Loading States

### Lazy Loading

```tsx
<Image
  src="..."
  alt="..."
  loading="lazy"        {/* Default */}
  priority={false}      {/* Normal priority */}
/>

{/* High priority (tải ngay) */}
<Image
  src="..."
  alt="..."
  loading="eager"
  priority={true}
/>
```

### Custom Placeholder

```tsx
<Image
  src="..."
  alt="..."
  placeholder="/images/blur-placeholder.jpg"
  fallback="/images/error-fallback.jpg"
/>
```

## Advanced Usage

### Avatar Component

```tsx
<Image
  src="/user-avatar.jpg"
  alt="Avatar của John Doe"
  size="lg"
  aspectRatio="square"
  rounded="full"
  objectFit="cover"
  className="border-2 border-white"
/>
```

### Product Image

```tsx
<Image
  src="/product.jpg"
  alt="Tên sản phẩm"
  aspectRatio="square"
  rounded="lg"
  shadow="md"
  zoomOnHover={true}
  placeholder="/images/product-placeholder.jpg"
  fallback="/images/product-error.jpg"
/>
```

### Hero Image

```tsx
<Image
  src="/hero-banner.jpg"
  alt="Banner chính"
  size="full"
  aspectRatio="wide"
  objectFit="cover"
  priority={true}
  loading="eager"
  overlay={true}
  overlayColor="black"
  overlayOpacity={0.3}
/>
```

### Card Image

```tsx
<Image
  src="/card-image.jpg"
  alt="Ảnh thẻ"
  aspectRatio="video"
  rounded="lg"
  shadow="md"
  fadeIn={true}
  className="mb-4"
/>
```

## Event Callbacks

```tsx
<Image
  src="..."
  alt="..."
  onLoad={() => console.log("Ảnh đã tải xong")}
  onError={() => console.log("Lỗi khi tải ảnh")}
  onLoadStart={() => console.log("Bắt đầu tải ảnh")}
/>
```

## Custom Styling

```tsx
<Image
  src="..."
  alt="..."
  className="custom-image-class"
  containerClassName="custom-container-class"
  style={{ filter: "grayscale(100%)" }}
  containerStyle={{ border: "2px solid red" }}
/>
```

## TypeScript Props

```tsx
interface ImageProps {
  src: string; // Required
  alt: string; // Required

  // Variants
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "full";
  aspectRatio?: "square" | "video" | "portrait" | "landscape" | "wide" | "auto";
  customAspectRatio?: string;
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "full";
  shadow?: "none" | "sm" | "md" | "lg" | "xl";

  // Loading
  loading?: "lazy" | "eager";
  placeholder?: string;
  fallback?: string;
  blur?: boolean;

  // Effects
  overlay?: boolean;
  overlayColor?: string;
  overlayOpacity?: number;
  zoomOnHover?: boolean;
  objectFit?: "contain" | "cover" | "fill" | "none" | "scale-down";

  // Animation
  fadeIn?: boolean;
  animationDuration?: number;

  // Callbacks
  onLoad?: () => void;
  onError?: () => void;
  onLoadStart?: () => void;

  // Styling
  className?: string;
  containerClassName?: string;
  style?: React.CSSProperties;
  containerStyle?: React.CSSProperties;

  // Performance
  priority?: boolean;
  quality?: number;
}
```

## Best Practices

### 1. Luôn cung cấp `alt` text

```tsx
// ✅ Tốt
<Image src="..." alt="Mô tả ảnh chi tiết" />

// ❌ Không tốt
<Image src="..." alt="" />
```

### 2. Sử dụng `priority` cho ảnh quan trọng

```tsx
// ✅ Hero image, above-the-fold
<Image src="..." alt="..." priority={true} />

// ✅ Ảnh thường, below-the-fold
<Image src="..." alt="..." loading="lazy" />
```

### 3. Cung cấp placeholder và fallback

```tsx
<Image
  src="..."
  alt="..."
  placeholder="/images/blur-placeholder.jpg"
  fallback="/images/error.jpg"
/>
```

### 4. Sử dụng aspect ratio thay vì size cố định

```tsx
// ✅ Responsive
<Image src="..." alt="..." aspectRatio="video" />

// ❌ Cố định
<Image src="..." alt="..." style={{width: 400, height: 300}} />
```

### 5. Tối ưu performance

```tsx
// ✅ Lazy loading cho hầu hết ảnh
<Image src="..." alt="..." loading="lazy" />

// ✅ Eager loading cho ảnh quan trọng
<Image src="..." alt="..." loading="eager" priority={true} />
```

## Troubleshooting

### Ảnh không hiển thị

- Kiểm tra đường dẫn `src`
- Kiểm tra quyền truy cập file
- Xem console có lỗi CORS không

### Performance chậm

- Sử dụng `loading="lazy"` cho ảnh không quan trọng
- Cung cấp `placeholder` để UX tốt hơn
- Tối ưu kích thước ảnh gốc

### TypeScript errors

- Import đúng types: `import type { ImageProps } from '@/components/image'`
- Kiểm tra props truyền vào
- Cập nhật phiên bản TypeScript

## Examples Repository

Xem thêm ví dụ tại: `/src/components/image/examples/`
