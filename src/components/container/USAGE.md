# Container Component

Component Container được cải thiện với nhiều tính năng linh hoạt để quản lý layout và spacing.

## Tính năng chính

- ✅ Responsive design với các breakpoint khác nhau
- ✅ Tùy chỉnh padding và section spacing
- ✅ Hỗ trợ fluid layout
- ✅ TypeScript với type safety
- ✅ Polymorphic component (có thể render như các element khác)
- ✅ ForwardRef support

## Props

| Prop         | Type                                              | Default  | Mô tả                        |
| ------------ | ------------------------------------------------- | -------- | ---------------------------- |
| `children`   | `React.ReactNode`                                 | -        | Nội dung bên trong container |
| `className`  | `string`                                          | -        | CSS classes tùy chỉnh        |
| `size`       | `"sm" \| "md" \| "lg" \| "xl" \| "2xl" \| "full"` | `"xl"`   | Kích thước max-width         |
| `padding`    | `"none" \| "sm" \| "md" \| "lg" \| "xl"`          | `"md"`   | Padding ngang                |
| `center`     | `boolean`                                         | `true`   | Căn giữa container           |
| `fluid`      | `boolean`                                         | `false`  | Chiếm toàn bộ chiều rộng     |
| `responsive` | `boolean`                                         | `false`  | Padding responsive           |
| `section`    | `"none" \| "sm" \| "md" \| "lg" \| "xl" \| "2xl"` | `"none"` | Spacing dọc                  |
| `as`         | `React.ElementType`                               | `"div"`  | Element type để render       |

## Cách sử dụng cơ bản

```tsx
import Container from './components/container';

// Container đơn giản
<Container>
  <h1>Nội dung của tôi</h1>
</Container>

// Container với size nhỏ hơn
<Container size="md">
  <p>Nội dung với max-width nhỏ hơn</p>
</Container>

// Container fluid (full width)
<Container fluid>
  <div>Chiếm toàn bộ chiều rộng</div>
</Container>
```

## Responsive padding

```tsx
// Padding tự động responsive
<Container responsive padding="md">
  <div>Padding sẽ thay đổi theo breakpoint</div>
</Container>

// Kết quả: px-4 sm:px-6 lg:px-8
```

## Section spacing

```tsx
// Thêm spacing dọc cho section
<Container section="lg">
  <h2>Section với spacing dọc</h2>
  <p>Padding vertical: py-16</p>
</Container>
```

## Polymorphic usage

```tsx
// Render như section element
<Container as="section" section="xl">
  <h1>Main Section</h1>
</Container>

// Render như main element
<Container as="main" size="2xl" padding="lg">
  <div>Main content area</div>
</Container>
```

## Ví dụ thực tế

### Hero Section

```tsx
<Container as="section" size="2xl" section="2xl" responsive>
  <div className="text-center">
    <h1 className="text-4xl font-bold">Welcome to our site</h1>
    <p className="text-lg mt-4">Amazing content goes here</p>
  </div>
</Container>
```

### Product Grid

```tsx
<Container size="xl" padding="lg" section="md">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {products.map((product) => (
      <ProductCard key={product.id} product={product} />
    ))}
  </div>
</Container>
```

### Sidebar Layout

```tsx
<Container fluid className="flex">
  <aside className="w-64">Sidebar</aside>
  <Container size="lg" className="flex-1">
    <main>Main content</main>
  </Container>
</Container>
```

## Size breakpoints

- `sm`: max-w-screen-sm (640px)
- `md`: max-w-screen-md (768px)
- `lg`: max-w-screen-lg (1024px)
- `xl`: max-w-screen-xl (1280px)
- `2xl`: max-w-screen-2xl (1536px)
- `full`: max-w-full (100%)

## Padding values

- `none`: Không có padding
- `sm`: px-2 (8px)
- `md`: px-4 (16px)
- `lg`: px-6 (24px)
- `xl`: px-8 (32px)

## Section spacing values

- `none`: Không có spacing
- `sm`: py-8 (32px)
- `md`: py-12 (48px)
- `lg`: py-16 (64px)
- `xl`: py-20 (80px)
- `2xl`: py-24 (96px)
