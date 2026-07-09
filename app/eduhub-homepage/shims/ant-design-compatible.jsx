// src/shims/ant-design-compatible.jsx
// Feature5.jsx (gốc) import { Icon } từ '@ant-design/compatible' - package này chỉ hỗ trợ
// antd 3.x/5.x, xung đột version với antd 4.x đang dùng trong project.
// Shim này cung cấp lại đúng API `<Icon type="mobile" />` bằng @ant-design/icons (antd 4),
// KHÔNG thay đổi cách Feature5.jsx sử dụng nó.
import React from 'react';
import * as Icons from '@ant-design/icons';

const iconMap = {
  mobile: Icons.MobileOutlined,
  tablet: Icons.TabletOutlined,
  laptop: Icons.LaptopOutlined,
};

export function Icon({ type, ...props }) {
  const Cmp = iconMap[type] || Icons.AppstoreOutlined;
  return <Cmp {...props} />;
}
