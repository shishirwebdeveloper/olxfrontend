import { Row, Col } from "antd";
import { Menu } from "antd";
import {
  HomeOutlined,
  UserOutlined,
  ProductOutlined,
  SettingOutlined,
  DownOutlined,
} from "@ant-design/icons";
const Header = ()=>{
  const items = [
    {
      key: "home",
      icon: <HomeOutlined />,
      label: "Home"
    },
    {
      key: "users",
      icon: <UserOutlined />,
      label: "Users"
    },
    {
      key: "products",
      icon: <ProductOutlined />,
      label: "Products"
    },
    {
      key: "settings",
      icon: <SettingOutlined />,
      label: "Settings"
    },
    {
      key: "Contactus",
      icon: <DownOutlined />,
      label: "Contactus"
    }
  ];
      return <>
      <Row>
        <Col span={24}>
         <Menu
      mode="horizontal"
      defaultSelectedKeys={["home"]}
      items={items}
      theme="dark"
    />
        </Col>
      </Row>
      </>
}

export default Header;