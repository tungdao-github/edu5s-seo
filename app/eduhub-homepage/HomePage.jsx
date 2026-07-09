// src/HomePage.jsx
import React from 'react';
import { enquireScreen } from 'enquire-js';

// --- Toàn bộ import dưới đây là CODE GỐC trong file zip, KHÔNG chỉnh sửa gì ---
import Nav0 from './components/Nav0';
import Banner0 from './components/Banner0';
import Banner1 from './components/Banner1';
import Banner2 from './components/Banner2';
import Banner3 from './components/Banner3';
import Banner4 from './components/Banner4';
import Banner5 from './components/Banner5';
import Feature6 from './components/Feature6';
import Feature0 from './components/Feature0';
import Content0 from './components/Content0';
import Content9 from './components/Content9';
import Teams1 from './components/Teams1';
import Content1 from './components/Content1';
import Feature1 from './components/Feature1';
import Feature2 from './components/Feature2';
import Feature3 from './components/Feature3';
import Feature4 from './components/Feature4';
import Feature5 from './components/Feature5';
import Feature7 from './components/Feature7';
import Content3 from './components/Content3';
import Content5 from './components/Content5';
import Pricing0 from './components/Pricing0';
import Pricing1 from './components/Pricing1';
import Pricing2 from './components/Pricing2';
import Teams0 from './components/Teams0';
import Teams2 from './components/Teams2';
import Teams3 from './components/Teams3';
import Teams4 from './components/Teams4';
import Content12 from './components/Content12';
import Content13 from './components/Content13';
import Contact0 from './components/Contact0';
import Footer1 from './components/Footer1';

import {
  Nav00DataSource,
  Banner01DataSource,
  Banner10DataSource,
  Banner20DataSource,
  Banner30DataSource,
  Banner40DataSource,
  Banner50DataSource,
  Feature60DataSource,
  Feature00DataSource,
  Content00DataSource,
  Content90DataSource,
  Teams10DataSource,
  Content10DataSource,
  Feature10DataSource,
  Feature20DataSource,
  Feature30DataSource,
  Feature40DataSource,
  Feature50DataSource,
  Feature70DataSource,
  Content30DataSource,
  Content50DataSource,
  Pricing00DataSource,
  Pricing10DataSource,
  Pricing20DataSource,
  Teams00DataSource,
  Teams20DataSource,
  Teams30DataSource,
  Teams40DataSource,
  Content120DataSource,
  Content130DataSource,
  Contact00DataSource,
  Footer10DataSource,
} from './components/data.source.jsx';
import './components/less/antMotionStyle.less';
// --- hết phần import gốc, không có dòng nào trong các component/less bị sửa ---

import { getCourses } from './api';
import { buildCoursesDataSource } from './dynamicCourses';
import SectionBoundary from './SectionBoundary';

let isMobile;
enquireScreen((b) => {
  isMobile = b;
});

export default class HomePage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isMobile,
      coursesDataSource: buildCoursesDataSource([]),
      loadingCourses: true,
      courseError: null,
    };
  }

  componentDidMount() {
    enquireScreen((b) => {
      this.setState({ isMobile: !!b });
    });

    getCourses()
      .then((data) => {
        const courses = Array.isArray(data) ? data : data.items || data.data || [];
        this.setState({
          coursesDataSource: buildCoursesDataSource(courses),
          loadingCourses: false,
        });
      })
      .catch((err) => {
        console.error('Không tải được /api/courses:', err);
        this.setState({ loadingCourses: false, courseError: err.message });
      });
  }

  handleCoursesClick = (e) => {
    const blockEl = e.target.closest('.teams1-block-wrapper .block, .block-wrapper .block');
    if (!blockEl) return;
    const idx = Array.from(blockEl.parentNode.children).indexOf(blockEl);
    const block = this.state.coursesDataSource.block.children[idx];
    if (block && block.courseId !== undefined) {
      window.location.href = `/course.html?id=${block.courseId}`;
    }
  };

  render() {
    const { isMobile, coursesDataSource, loadingCourses, courseError } = this.state;
    return (
      <div className="templates-wrapper">
        <h1>hi</h1>
        <SectionBoundary name="Nav0">
          <Nav0 id="Nav0_0" key="Nav0_0" dataSource={Nav00DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Banner0">
          <Banner0 id="Banner0_1" key="Banner0_1" dataSource={Banner01DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Banner1 (Slide sự kiện/khai giảng)">
          <Banner1 id="Banner1_0" key="Banner1_0" dataSource={Banner10DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Feature6 (Con số ấn tượng)">
          <Feature6 id="Feature6_0" key="Feature6_0" dataSource={Feature60DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Content0 (Danh mục khóa học)">
          <Content0 id="Content0_0" key="Content0_0" dataSource={Content00DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Content3 (Nền tảng công nghệ)">
          <Content3 id="Content3_0" key="Content3_0" dataSource={Content30DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Feature0 (Vì sao chọn chúng tôi)">
          <div id="features">
            <Feature0 id="Feature0_0" key="Feature0_0" dataSource={Feature00DataSource} isMobile={isMobile} />
          </div>
        </SectionBoundary>

        <SectionBoundary name="Content9 (Quy trình học tập)">
          <Content9 id="Content9_0" key="Content9_0" dataSource={Content90DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Teams1 (Danh sách khóa học)">
          <div id="courses" onClick={this.handleCoursesClick} style={{ cursor: 'pointer' }}>
            {loadingCourses && (
              <p style={{ textAlign: 'center', padding: 24 }}>Đang tải khóa học từ API...</p>
            )}
            {courseError && (
              <p style={{ textAlign: 'center', padding: 24, color: 'red' }}>
                Không tải được khóa học ({courseError}). Kiểm tra API_BASE trong src/api.js và CORS ở backend.
              </p>
            )}
            <Teams1 id="Teams1_courses" key="Teams1_courses" dataSource={coursesDataSource} isMobile={isMobile} />
          </div>
        </SectionBoundary>

        <SectionBoundary name="Content1 (Về EduHub)">
          <Content1 id="Content1_0" key="Content1_0" dataSource={Content10DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Feature1 (Quản lý học tập thông minh)">
          <Feature1 id="Feature1_0" key="Feature1_0" dataSource={Feature10DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Feature2 (Hạ tầng học tập ổn định)">
          <Feature2 id="Feature2_0" key="Feature2_0" dataSource={Feature20DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Banner3 (Flash Sale)">
          <Banner3 id="Banner3_0" key="Banner3_0" dataSource={Banner30DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Feature3 (Tính năng nổi bật)">
          <Feature3 id="Feature3_0" key="Feature3_0" dataSource={Feature30DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Feature5 (Học trên mọi thiết bị)">
          <Feature5 id="Feature5_0" key="Feature5_0" dataSource={Feature50DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Banner4 (App di động EduHub)">
          <Banner4 id="Banner4_0" key="Banner4_0" dataSource={Banner40DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Feature7 (Công cụ hỗ trợ học tập)">
          <Feature7 id="Feature7_0" key="Feature7_0" dataSource={Feature70DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Feature4 (Quyền lợi thành viên)">
          <Feature4 id="Feature4_0" key="Feature4_0" dataSource={Feature40DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Pricing0 (Gói Premium nổi bật)">
          <Pricing0 id="Pricing0_0" key="Pricing0_0" dataSource={Pricing00DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Pricing1 (Gói học viên)">
          <div id="pricing">
            <Pricing1 id="Pricing1_0" key="Pricing1_0" dataSource={Pricing10DataSource} isMobile={isMobile} />
          </div>
        </SectionBoundary>

        <SectionBoundary name="Pricing2 (Bảng so sánh chi tiết)">
          <Pricing2 id="Pricing2_0" key="Pricing2_0" dataSource={Pricing20DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Teams1 (Giảng viên tiêu biểu)">
          <div id="instructors">
            <Teams1 id="Teams1_instructors" key="Teams1_instructors" dataSource={Teams10DataSource} isMobile={isMobile} />
          </div>
        </SectionBoundary>

        <SectionBoundary name="Teams0 (Cảm nhận học viên)">
          <Teams0 id="Teams0_0" key="Teams0_0" dataSource={Teams00DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Teams2 (Hội đồng cố vấn)">
          <Teams2 id="Teams2_0" key="Teams2_0" dataSource={Teams20DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Teams3 (Đội ngũ EduHub)">
          <Teams3 id="Teams3_0" key="Teams3_0" dataSource={Teams30DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Teams4 (Diễn giả khách mời)">
          <Teams4 id="Teams4_0" key="Teams4_0" dataSource={Teams40DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Banner2 (Sự kiện Demo Day)">
          <Banner2 id="Banner2_0" key="Banner2_0" dataSource={Banner20DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Content12 (Đối tác đồng hành)">
          <Content12 id="Content12_0" key="Content12_0" dataSource={Content120DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Content5 (Câu chuyện học viên)">
          <Content5 id="Content5_0" key="Content5_0" dataSource={Content50DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Banner5 (Giới thiệu ứng dụng)">
          <Banner5 id="Banner5_0" key="Banner5_0" dataSource={Banner50DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Contact0 (Văn phòng đại diện)">
          <Contact0 id="Contact0_0" key="Contact0_0" dataSource={Contact00DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Content13 (CTA trước footer)">
          <Content13 id="Content13_0" key="Content13_0" dataSource={Content130DataSource} isMobile={isMobile} />
        </SectionBoundary>

        <SectionBoundary name="Footer1">
          <div id="contact">
            <Footer1 id="Footer1_0" key="Footer1_0" dataSource={Footer10DataSource} isMobile={isMobile} />
          </div>
        </SectionBoundary>
      </div>
    );
  }
}
