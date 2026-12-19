import { Col, Row } from 'antd';
import { DatePicker } from 'antd';
import Product from './product';
const Body = ()=>{


    // call api
    // array of  object
    const product1 = {
        id:1,
        name:"apple",
        price:500,
        image:"https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61d88xzrklL._AC_UL480_QL65_.jpg",
        description:"This is 1 descr"
    }

     const product2 = {
        id:1,
        name:"noika",
        price:900,
        image:"https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61KRgiSiB0L._SL1200_.jpg",
        description:"This is 2 descr"
    }

    const product3 = {
        id:1,
        name:"noika",
        price:900,
        image:"https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61KRgiSiB0L._SL1200_.jpg",
        description:"This is 2 descr"
    }


    return <>
     <Row>
      <Col span={8}>left link</Col>
      <Col span={8}>
      <Row>
        <Col span={8}><Product productdata={product1}/></Col>
        <Col span={8}><Product productdata={product2}/></Col>
        <Col span={8}><Product productdata={product3}/></Col>
        
      </Row>
      
      
      </Col>
      <Col span={8}>right link</Col>
    </Row>
    </>
}

export default Body;