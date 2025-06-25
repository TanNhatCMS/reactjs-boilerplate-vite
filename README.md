# Eyepax React E-commerce Application

A modern, full-featured e-commerce React application built with TypeScript, featuring advanced UI components, state management, authentication, and theming capabilities.

## 🚀 Features

- **🛒 E-commerce Functionality**: Complete shopping cart with product management
- **🔐 JWT Authentication**: Secure user authentication and authorization
- **🎨 Advanced Theming**: Multi-theme support with dark/light modes and color presets
- **📱 Responsive Design**: Mobile-first design with Tailwind CSS
- **🎯 Type Safety**: Full TypeScript implementation with strict typing
- **⚡ Performance**: Vite for fast development and optimized builds
- **🧩 Component Architecture**: Modular, reusable UI components
- **🗂️ State Management**: Redux Toolkit with persistence
- **🎨 Modern UI**: Beautiful, accessible components with proper variants

## 🏗️ Project Architecture

### Technology Stack

- **Frontend**: React 19.1.0 + TypeScript
- **Build Tool**: Vite 6.3.5
- **Styling**: Tailwind CSS 4.1.10
- **State Management**: Redux Toolkit + Redux Persist
- **Routing**: React Router v7
- **Authentication**: JWT with custom implementation
- **Form Handling**: React Hook Form + Yup validation
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Notifications**: Notistack

### 📁 Folder Structure Analysis

#### `/src` - Main Application Source

**Core Application Files:**

- `App.tsx` - Root component with provider hierarchy
- `main.tsx` - Application entry point with strict mode
- `index.css` - Global styles and CSS variables

#### `/auth` - Authentication System

```
auth/
├── jwt/
│   ├── auth-context.tsx    # Authentication context definition
│   ├── auth-provider.tsx   # JWT authentication provider
│   ├── auth-consumer.tsx   # Authentication state consumer
│   ├── types.ts           # Auth TypeScript definitions
│   └── utils.ts           # Auth utility functions
```

**🔥 Authentication Highlights:**

- JWT-based authentication with automatic token refresh
- Type-safe authentication state management
- Protected route handling
- Secure token storage and validation

#### `/components` - Reusable UI Components

**🎨 Design System Components:**

```
components/
├── button/           # Primary action buttons with variants
├── card/            # Container components for content
├── container/       # Layout wrapper components
├── hook-form/       # Form components with validation
├── icon-button/     # Interactive icon buttons
├── image/           # Image display with gallery & lightbox
├── loading-screen/  # Advanced loading states
└── settings/        # Theme & settings management
```

**💡 Component Architecture Tips:**

- **Variants Pattern**: Each component uses `class-variance-authority` for consistent styling variants
- **Compound Components**: Complex components like settings drawer use compound pattern
- **Hook Integration**: Form components integrate with React Hook Form
- **Accessibility**: All components follow ARIA guidelines

#### `/layouts` - Application Layouts

```
layouts/
├── auth/           # Authentication pages layout
├── dashboard/      # Admin/dashboard layout with navigation
└── main/          # Public pages layout
```

**🏛️ Layout Features:**

- **Responsive Navigation**: Horizontal, vertical, and mini nav variants
- **Header Integration**: Context-aware headers with user actions
- **Layout Persistence**: Settings persist across sessions

#### `/pages` - Application Pages

```
pages/
├── auth/          # Authentication pages (login, register)
├── cart.tsx       # Shopping cart page
└── home.tsx       # Product catalog homepage
```

#### `/redux` - State Management

```
redux/
├── slices/
│   ├── cart.ts      # Shopping cart state management
│   └── product.ts   # Product catalog state
├── store.ts         # Redux store configuration
└── root-reducer.ts  # Combined reducers
```

**⚡ Redux Architecture:**

- **Redux Toolkit**: Modern Redux with simplified syntax
- **Persistence**: Cart state persists across browser sessions
- **Type Safety**: Fully typed actions and selectors
- **Async Thunks**: Proper async action handling

#### `/routes` - Navigation & Routing

```
routes/
├── paths.ts       # Centralized route constants
└── routes.tsx     # Route configuration with protection
```

#### `/sections` - Feature Sections

```
sections/
├── auth/          # Authentication UI components
├── cart/          # Shopping cart UI sections
└── home/          # Homepage product display
```

**🎯 Section Pattern Benefits:**

- **Feature Isolation**: Each section contains related components
- **Business Logic Separation**: UI components separated from business logic
- **Reusability**: Sections can be reused across different layouts

#### `/theme` - Theming System

```
theme/
├── options/       # Theme configuration options
├── palette.ts     # Color system definitions
├── typography.ts  # Typography scale
└── css.ts        # CSS-in-JS utilities
```

**🎨 Advanced Theming Features:**

- **Multi-theme Support**: Light, dark, and auto modes
- **Color Presets**: Multiple color schemes (emerald, violet, rose, amber, cyan)
- **Dynamic Switching**: Real-time theme switching with persistence
- **CSS Variables**: Modern CSS custom properties integration
- **Responsive Typography**: Fluid typography scales

#### `/types` - TypeScript Definitions

```
types/
├── cart.ts        # Shopping cart type definitions
└── product.ts     # Product model definitions
```

#### `/utils` - Utility Functions

```
utils/
├── axios.ts       # HTTP client configuration
└── cn.ts         # Tailwind CSS class name utilities
```

## 🛠️ Development Tips & Best Practices

### 🎯 Component Development

1. **Use Variants**: Leverage the variants system for consistent styling

   ```typescript
   const buttonVariants = cva("base-classes", {
     variants: { size: { sm: "...", lg: "..." } },
   });
   ```

2. **Type Everything**: Strict TypeScript usage with proper interfaces
3. **Form Integration**: Use React Hook Form with Yup validation
4. **Responsive Design**: Mobile-first approach with Tailwind breakpoints

### 🔄 State Management

1. **Redux Slices**: Use createSlice for cleaner action creators
2. **Async Thunks**: Handle API calls with createAsyncThunk
3. **Selectors**: Create reusable selectors for component consumption
4. **Persistence**: Configure redux-persist for cart and user preferences

### 🎨 Theming & Styling

1. **CSS Variables**: Use theme tokens for consistent spacing and colors
2. **Dark Mode**: Implement with Tailwind's dark mode classes
3. **Component Variants**: Use CVA for maintainable component styling
4. **Settings System**: Leverage the advanced settings drawer for customization

### 🔐 Authentication Flow

1. **Protected Routes**: Wrap routes with authentication guards
2. **Token Management**: Automatic refresh and secure storage
3. **User Context**: Access user state throughout the application
4. **Error Handling**: Graceful authentication error handling

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
yarn install

# Start development server
yarn dev

# Build for production
yarn build

# Preview production build
yarn preview
```

### Environment Setup

1. Configure authentication endpoints in `src/utils/axios.ts`
2. Set up environment variables for API URLs
3. Configure JWT secret keys for production

## 📦 Build & Deployment

The application uses Vite for optimized builds with:

- **Tree Shaking**: Automatic dead code elimination
- **Code Splitting**: Route-based code splitting
- **Asset Optimization**: Image and CSS optimization
- **TypeScript Compilation**: Full type checking during build

## 🎯 What Makes This Codebase Special

1. **🏗️ Enterprise Architecture**: Scalable folder structure with clear separation of concerns
2. **🎨 Advanced Theming**: Most comprehensive theming system with real-time switching
3. **🔧 Developer Experience**: Excellent TypeScript support with proper type definitions
4. **🧩 Component Library**: Professional-grade reusable components
5. **⚡ Performance**: Optimized with modern build tools and best practices
6. **🛡️ Type Safety**: 100% TypeScript coverage with strict configuration
7. **🎯 Modern Patterns**: Uses latest React patterns and best practices
8. **🔐 Security**: Secure authentication with JWT and proper error handling

## 🤝 Contributing

1. Follow the established folder structure
2. Maintain TypeScript strict mode compliance
3. Use the component variant system for styling
4. Write comprehensive type definitions
5. Test theme switching and responsive behavior

## 📄 License

This project is private and proprietary to Eyepax.

---

Built with ❤️ using React, TypeScript, and modern web technologies.
