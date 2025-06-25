import { useMemo } from "react";
import {
  Home,
  ShoppingCart,
  Users,
  BarChart3,
  FileText,
  Settings,
  Folder,
  Mail,
  MessageCircle,
  Calendar,
  Briefcase,
  MapPin,
  CreditCard,
  BookOpen,
  Zap,
  Layers,
  Palette,
} from "lucide-react";

// Icon mapping function
const icon = (name: string) => {
  const icons: Record<string, any> = {
    dashboard: Home,
    demo: Layers,
    components: Palette,
    ecommerce: ShoppingCart,
    analytics: BarChart3,
    banking: CreditCard,
    booking: Calendar,
    file: FileText,
    user: Users,
    product: ShoppingCart,
    order: Briefcase,
    invoice: CreditCard,
    blog: BookOpen,
    job: Briefcase,
    tour: MapPin,
    fileManager: Folder,
    mail: Mail,
    chat: MessageCircle,
    calendar: Calendar,
    kanban: Zap,
    settings: Settings,
  };
  return icons[name] || Home;
};

const ICONS = {
  dashboard: icon("dashboard"),
  demo: icon("demo"),
  components: icon("components"),
  ecommerce: icon("ecommerce"),
  analytics: icon("analytics"),
  banking: icon("banking"),
  booking: icon("booking"),
  file: icon("file"),
  user: icon("user"),
  product: icon("product"),
  order: icon("order"),
  invoice: icon("invoice"),
  blog: icon("blog"),
  job: icon("job"),
  tour: icon("tour"),
  fileManager: icon("fileManager"),
  mail: icon("mail"),
  chat: icon("chat"),
  calendar: icon("calendar"),
  kanban: icon("kanban"),
  settings: icon("settings"),
};

// Localization hook mock (replace with actual implementation)
const useLocales = () => ({
  t: (key: string) => {
    const translations: Record<string, string> = {
      overview: "Overview",
      demo: "Demo",
      components: "Components",
      management: "Management",
      app: "Dashboard",
      layoutDemo: "Layout Demo",
      componentsDemo: "Components Demo",
      ecommerce: "E-commerce",
      analytics: "Analytics",
      banking: "Banking",
      booking: "Booking",
      file: "File",
      user: "User",
      profile: "Profile",
      list: "List",
      create: "Create",
      edit: "Edit",
      account: "Account",
      product: "Product",
      details: "Details",
      order: "Order",
      invoice: "Invoice",
      blog: "Blog",
      post: "Post",
      job: "Job",
      tour: "Tour",
      fileManager: "File Manager",
      mail: "Mail",
      chat: "Chat",
      calendar: "Calendar",
      kanban: "Kanban",
      settings: "Settings",
    };
    return translations[key] || key;
  },
});

// Paths configuration
const paths = {
  dashboard: {
    root: "/dashboard",
    demo: "/demo",
    componentsDemo: "/components-demo",
    general: {
      ecommerce: "/dashboard/ecommerce",
      analytics: "/dashboard/analytics",
      banking: "/dashboard/banking",
      booking: "/dashboard/booking",
      file: "/dashboard/file",
    },
    user: {
      root: "/dashboard/user",
      list: "/dashboard/user/list",
      new: "/dashboard/user/new",
      edit: (id: string) => `/dashboard/user/${id}/edit`,
      profile: "/dashboard/user/profile",
      account: "/dashboard/user/account",
    },
    product: {
      root: "/dashboard/product",
      list: "/dashboard/product/list",
      new: "/dashboard/product/new",
      edit: (id: string) => `/dashboard/product/${id}/edit`,
      details: (id: string) => `/dashboard/product/${id}`,
    },
    order: {
      root: "/dashboard/order",
      list: "/dashboard/order/list",
      details: (id: string) => `/dashboard/order/${id}`,
    },
    invoice: {
      root: "/dashboard/invoice",
      list: "/dashboard/invoice/list",
      new: "/dashboard/invoice/new",
      edit: (id: string) => `/dashboard/invoice/${id}/edit`,
      details: (id: string) => `/dashboard/invoice/${id}`,
    },
    blog: {
      root: "/dashboard/blog",
      list: "/dashboard/blog/list",
      new: "/dashboard/blog/new",
      edit: (id: string) => `/dashboard/blog/${id}/edit`,
      post: (title: string) => `/dashboard/blog/post/${title}`,
    },
    job: {
      root: "/dashboard/job",
      list: "/dashboard/job/list",
      new: "/dashboard/job/new",
      edit: (id: string) => `/dashboard/job/${id}/edit`,
    },
    tour: {
      root: "/dashboard/tour",
      list: "/dashboard/tour/list",
      new: "/dashboard/tour/new",
      edit: (id: string) => `/dashboard/tour/${id}/edit`,
    },
    fileManager: "/dashboard/file-manager",
    mail: "/dashboard/mail",
    chat: "/dashboard/chat",
    calendar: "/dashboard/calendar",
    kanban: "/dashboard/kanban",
    settings: "/settings-demo",
  },
};

export interface NavItem {
  title: string;
  path: string;
  icon: any;
  children?: NavItem[];
  roles?: string[];
  disabled?: boolean;
  label?: string;
  caption?: string;
  external?: boolean;
}

export interface NavSection {
  subheader: string;
  items: NavItem[];
}

export function useNavData(): NavSection[] {
  const { t } = useLocales();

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
        ],
      },
      // DEMO Section
      {
        subheader: t("demo"),
        items: [
          {
            title: t("layoutDemo"),
            path: paths.dashboard.demo,
            icon: ICONS.demo,
            caption: "Theme & Layout testing",
          },
          {
            title: t("componentsDemo"),
            path: paths.dashboard.componentsDemo,
            icon: ICONS.components,
            caption: "All UI components showcase",
          },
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
              {
                title: t("profile"),
                path: paths.dashboard.user.profile,
                icon: ICONS.user,
              },
              {
                title: t("list"),
                path: paths.dashboard.user.list,
                icon: ICONS.user,
              },
              {
                title: t("create"),
                path: paths.dashboard.user.new,
                icon: ICONS.user,
              },
              {
                title: t("edit"),
                path: paths.dashboard.user.edit("demo"),
                icon: ICONS.user,
              },
              {
                title: t("account"),
                path: paths.dashboard.user.account,
                icon: ICONS.user,
              },
            ],
          },

          // PRODUCT
          {
            title: t("product"),
            path: paths.dashboard.product.root,
            icon: ICONS.product,
            children: [
              {
                title: t("list"),
                path: paths.dashboard.product.list,
                icon: ICONS.product,
              },
              {
                title: t("details"),
                path: paths.dashboard.product.details("demo"),
                icon: ICONS.product,
              },
              {
                title: t("create"),
                path: paths.dashboard.product.new,
                icon: ICONS.product,
              },
              {
                title: t("edit"),
                path: paths.dashboard.product.edit("demo"),
                icon: ICONS.product,
              },
            ],
          },

          // ORDER
          {
            title: t("order"),
            path: paths.dashboard.order.root,
            icon: ICONS.order,
            children: [
              {
                title: t("list"),
                path: paths.dashboard.order.list,
                icon: ICONS.order,
              },
              {
                title: t("details"),
                path: paths.dashboard.order.details("demo"),
                icon: ICONS.order,
              },
            ],
          },

          // INVOICE
          {
            title: t("invoice"),
            path: paths.dashboard.invoice.root,
            icon: ICONS.invoice,
            children: [
              {
                title: t("list"),
                path: paths.dashboard.invoice.list,
                icon: ICONS.invoice,
              },
              {
                title: t("details"),
                path: paths.dashboard.invoice.details("demo"),
                icon: ICONS.invoice,
              },
              {
                title: t("create"),
                path: paths.dashboard.invoice.new,
                icon: ICONS.invoice,
              },
              {
                title: t("edit"),
                path: paths.dashboard.invoice.edit("demo"),
                icon: ICONS.invoice,
              },
            ],
          },

          // BLOG
          {
            title: t("blog"),
            path: paths.dashboard.blog.root,
            icon: ICONS.blog,
            children: [
              {
                title: t("list"),
                path: paths.dashboard.blog.list,
                icon: ICONS.blog,
              },
              {
                title: t("create"),
                path: paths.dashboard.blog.new,
                icon: ICONS.blog,
              },
              {
                title: t("edit"),
                path: paths.dashboard.blog.edit("demo"),
                icon: ICONS.blog,
              },
              {
                title: t("post"),
                path: paths.dashboard.blog.post("demo"),
                icon: ICONS.blog,
              },
            ],
          },

          // JOB
          {
            title: t("job"),
            path: paths.dashboard.job.root,
            icon: ICONS.job,
            children: [
              {
                title: t("list"),
                path: paths.dashboard.job.list,
                icon: ICONS.job,
              },
              {
                title: t("create"),
                path: paths.dashboard.job.new,
                icon: ICONS.job,
              },
              {
                title: t("edit"),
                path: paths.dashboard.job.edit("demo"),
                icon: ICONS.job,
              },
            ],
          },

          // TOUR
          {
            title: t("tour"),
            path: paths.dashboard.tour.root,
            icon: ICONS.tour,
            children: [
              {
                title: t("list"),
                path: paths.dashboard.tour.list,
                icon: ICONS.tour,
              },
              {
                title: t("create"),
                path: paths.dashboard.tour.new,
                icon: ICONS.tour,
              },
              {
                title: t("edit"),
                path: paths.dashboard.tour.edit("demo"),
                icon: ICONS.tour,
              },
            ],
          },

          // Single items
          {
            title: t("fileManager"),
            path: paths.dashboard.fileManager,
            icon: ICONS.fileManager,
          },
          {
            title: t("mail"),
            path: paths.dashboard.mail,
            icon: ICONS.mail,
            label: "32", // Unread count
          },
          {
            title: t("chat"),
            path: paths.dashboard.chat,
            icon: ICONS.chat,
          },
          {
            title: t("calendar"),
            path: paths.dashboard.calendar,
            icon: ICONS.calendar,
          },
          {
            title: t("kanban"),
            path: paths.dashboard.kanban,
            icon: ICONS.kanban,
          },
          {
            title: t("settings"),
            path: paths.dashboard.settings,
            icon: ICONS.settings,
          },
        ],
      },
    ],
    [t]
  );

  return data;
}
