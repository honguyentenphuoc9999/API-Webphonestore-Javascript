import Dashboard from "../pages/backend/dashboard";
import { BannerAdd, BannerEdit, BannerList } from "../pages/backend/banner/List";

import { BrandAdd, BrandEdit, BrandList } from "../pages/backend/brand/List";
import { CategoryAdd, CategoryEdit, CategoryList } from "../pages/backend/category/List";
import { ContactAdd, ContactEdit, ContactList } from "../pages/backend/contact/List";
import { ProductAdd, ProductEdit, ProductList } from "../pages/backend/product/List";
import { PostAdd, PostEdit, PostList } from "../pages/backend/post/List";
import { TopicAdd, TopicEdit, TopicList } from "../pages/backend/topic/List";
import { UserAdd, UserEdit, UserList } from "../pages/backend/user/List";
import { OrderAdd, OrderEdit, OrderList } from "../pages/backend/order/List";
import { MenuAdd, MenuEdit, MenuList } from "../pages/backend/menu/List";

const adminRoutes = [
  {
    path: "/admin",
    element: Dashboard,
  },
  // Banner
  {
    path: "/admin/banner/List",
    element: BannerList,
  },
  {
    path: "/admin/banner/Add",
    element: BannerAdd,
  },
  {
    path: "/admin/banner/:id",
    element: BannerEdit,
  },
  //brand
  {
    path:"/admin/brand/Add",
    element: BrandAdd,
  },
  {
    path:"/admin/brand/Edit",
    element: BrandEdit,
  },
  {
    path:"/admin/brand/List",
    element: BrandList,
  },
  //category
  {
    path:"/admin/categoy/Add",
    element: CategoryAdd,
  },
  {
    path:"/admin/categoy/Edit",
    element: CategoryEdit,
  },
  {
    path:"/admin/categoy/List",
    element: CategoryList,
  },
  //contact
  {
    path:"/admin/contact/Add",
    element: ContactAdd,
  },
  {
    path:"/admin/contact/Edit",
    element: ContactEdit,
  },
  {
    path:"/admin/contact/List",
    element: ContactList,
  },
  //menu
  {
    path:"/admin/menu/Add",
    element: MenuAdd,
  },
  {
    path:"/admin/menu/Edit",
    element: MenuEdit,
  },
  {
    path:"/admin/menu/List",
    element: MenuList,
  },
  //order
  {
    path:"/admin/order/Add",
    element: OrderAdd,
  },
  {
    path:"/admin/order/Edit",
    element: OrderEdit,
  },
  {
    path:"/admin/order/List",
    element: OrderList,
  },
  //post
  {
    path:"/admin/post/Add",
    element:PostAdd,
  },
  {
    path:"/admin/post/Edit",
    element: PostEdit,
  },
  {
    path:"/admin/post/List",
    element: PostList,
  },
  //product
  {
    path:"/admin/product/Add",
    element:ProductAdd,
  },
  {
    path:"/admin/product/Edit",
    element: ProductEdit,
  },
  {
    path:"/admin/product/List",
    element: ProductList,
  },
  //topic
  {
    path:"/admin/topic/Add",
    element:TopicAdd,
  },
  {
    path:"/admin/topic/Edit",
    element: TopicEdit,
  },
  {
    path:"/admin/topic/List",
    element: TopicList,
  },
  //user
  {
    path:"/admin/user/Add",
    element:UserAdd,
  },
  {
    path:"/admin/user/Edit",
    element: UserEdit,
  },
  {
    path:"/admin/user/List",
    element: UserList,
  },
];

export default adminRoutes;