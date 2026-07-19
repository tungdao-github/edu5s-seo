import React from 'react';

export const Nav20DataSource = {
  isScrollLink: true,
  wrapper: { className: 'header2 home-page-wrapper jrhtw9ph4a-editor_css' },
  page: { className: 'home-page' },
  logo: {
    className: 'header2-logo',
    children: '/Edu-5s.jpg',
  },
  LinkMenu: {
    className: 'header2-menu',
    children: [
      { name: 'home', to: '/', children: 'Trang chủ', className: 'menu-item' },
      { name: 'courses', to: '/courses', children: 'Khóa học', className: 'menu-item' },
      { name: 'instructor', to: '/user/instructors', children: 'Giảng viên', className: 'menu-item' },
      { name: 'blog', to: '/blog', children: 'Blog', className: 'menu-item' },
    ],
  },
  mobileMenu: { className: 'header2-mobile-menu' },
  buttons: [
    { name: 'login', to: '/auth/login', children: 'Đăng nhập', className: 'menu-item-btn-outline' },
    { name: 'register', to: '/auth/register', children: 'Đăng ký', className: 'menu-item-btn-primary' },
  ],
};

export const Banner51DataSource = {
  wrapper: { className: 'home-page-wrapper banner5' },
  page: { className: 'home-page banner5-page' },
  childWrapper: {
    className: 'banner5-title-wrapper',
    children: [
      { name: 'title', children: 'EDU 5S', className: 'banner5-title' },
      { name: 'explain', className: 'banner5-explain', children: 'Nền tảng học trực tuyến hàng đầu Việt Nam' },
      { name: 'content', className: 'banner5-content', children: 'Học mọi lúc, mọi nơi với hàng trăm khóa học chất lượng cao từ các giảng viên hàng đầu. Phát triển kỹ năng, thăng tiến sự nghiệp.' },
      {
        name: 'button',
        className: 'banner5-button-wrapper',
        children: { href: '/courses', className: 'banner5-button', type: 'primary', children: 'Khám Phá Khóa Học' },
      },
    ],
  },
  image: {
    className: 'banner5-image',
    children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*-wAhRYnWQscAAAAAAAAAAABkARQnAQ',
  },
};

export const Banner30DataSource = {
  wrapper: { className: 'banner3' },
  textWrapper: {
    className: 'banner3-text-wrapper',
    children: [
      { name: 'nameEn', className: 'banner3-name-en', children: 'Learn Anytime · Anywhere · Any Device' },
      { name: 'slogan', className: 'banner3-slogan', children: 'Học Không Giới Hạn', texty: true },
      { name: 'name', className: 'banner3-name', children: 'Hơn 10.000 học viên đã thay đổi cuộc đời với Edu 5s' },
      { name: 'button', className: 'banner3-button', href: '/auth/register', children: 'Đăng Ký Miễn Phí' },
      { name: 'time', className: 'banner3-time', children: '2024 / Việt Nam' },
    ],
  },
};

export const Pricing00DataSource = {
  wrapper: { className: 'home-page-wrapper pricing0-wrapper' },
  OverPack: { playScale: 0.3, className: 'home-page pricing0' },
  imgWrapper: { className: 'pricing0-img-wrapper', md: 12, xs: 24 },
  img: {
    className: 'pricing0-img',
    name: 'image',
    children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*OnyWT4Nsxy0AAAAAAAAAAABjARQnAQ',
  },
  childWrapper: {
    className: 'pricing0-text-wrapper',
    md: 12,
    xs: 24,
    children: [
      { name: 'title', children: 'Gói Pro – Học Không Giới Hạn', className: 'pricing0-title' },
      {
        name: 'content',
        children: 'Truy cập toàn bộ hơn 500 khóa học. Học theo lộ trình cá nhân hóa với AI. Nhận chứng chỉ hoàn thành được công nhận. Hỗ trợ 1-1 từ giảng viên. Tải bài học xem offline mọi lúc.',
        className: 'pricing0-content',
      },
      { name: 'pricing', children: '299.000đ/tháng', className: 'pricing0-pricing' },
      {
        name: 'button',
        children: { icon: 'shopping-cart', href: '/auth/register?plan=pro', type: 'primary', children: 'Đăng Ký Ngay' },
      },
    ],
  },
};

export const Pricing10DataSource = {
  wrapper: { className: 'home-page-wrapper pricing1-wrapper' },
  page: { className: 'home-page pricing1' },
  OverPack: { playScale: 0.3, className: 'pricing1-content-wrapper' },
  titleWrapper: {
    className: 'pricing1-title-wrapper',
    children: [{ name: 'title', children: 'Bảng Giá', className: 'pricing1-title-h1' }],
  },
  block: {
    className: 'pricing1-block-wrapper',
    children: [
      {
        name: 'block0', className: 'pricing1-block', md: 8, xs: 24,
        children: {
          wrapper: { className: 'pricing1-block-box' },
          topWrapper: { className: 'pricing1-top-wrapper' },
          name: { className: 'pricing1-name', children: 'Miễn Phí' },
          money: { className: 'pricing1-money', children: '0đ' },
          content: {
            className: 'pricing1-content',
            children: (<span>Truy cập 50+ khóa học miễn phí<br />Video chất lượng HD<br />Cộng đồng học viên<br />Chứng chỉ hoàn thành cơ bản<br />Hỗ trợ qua email</span>),
          },
          line: { className: 'pricing1-line' },
          buttonWrapper: { className: 'pricing1-button-wrapper', children: { a: { className: 'pricing1-button', href: '/courses?free=true', children: 'Bắt Đầu Miễn Phí' } } },
        },
      },
      {
        name: 'block1', className: 'pricing1-block', md: 8, xs: 24,
        children: {
          wrapper: { className: 'pricing1-block-box active' },
          topWrapper: { className: 'pricing1-top-wrapper' },
          name: { className: 'pricing1-name', children: 'Pro' },
          money: { className: 'pricing1-money', children: '299.000đ' },
          content: {
            className: 'pricing1-content',
            children: (<span>Toàn bộ 500+ khóa học<br />Lộ trình học cá nhân hóa AI<br />Tải xuống học offline<br />Chứng chỉ được công nhận<br />Hỗ trợ 1-1 từ giảng viên</span>),
          },
          line: { className: 'pricing1-line' },
          buttonWrapper: { className: 'pricing1-button-wrapper', children: { a: { className: 'pricing1-button', href: '/auth/register?plan=pro', children: 'Đăng Ký Pro' } } },
        },
      },
      {
        name: 'block2', className: 'pricing1-block', md: 8, xs: 24,
        children: {
          wrapper: { className: 'pricing1-block-box' },
          topWrapper: { className: 'pricing1-top-wrapper' },
          name: { className: 'pricing1-name', children: 'Doanh Nghiệp' },
          money: { className: 'pricing1-money', children: 'Liên hệ' },
          content: {
            className: 'pricing1-content',
            children: (<span>Tài khoản không giới hạn<br />Quản lý nhóm học viên<br />Báo cáo tiến độ chi tiết<br />Nội dung đào tạo tùy chỉnh<br />Chuyên viên hỗ trợ riêng</span>),
          },
          line: { className: 'pricing1-line' },
          buttonWrapper: { className: 'pricing1-button-wrapper', children: { a: { className: 'pricing1-button', href: '/enterprise', children: 'Liên Hệ Tư Vấn' } } },
        },
      },
    ],
  },
};

export const Teams00DataSource = {
  wrapper: { className: 'home-page-wrapper teams0-wrapper' },
  OverPack: { playScale: 0.3, className: 'home-page teams0' },
  BannerAnim: {
    className: 'banner-anim',
    children: [
      {
        name: 'elem0',
        className: 'teams0-banner-user-elem',
        titleWrapper: {
          className: 'teams0-content-wrapper',
          children: [
            { name: 'image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*njqxS5Ky7CQAAAAAAAAAAABjARQnAQ', className: 'teams0-image' },
            { name: 'content', children: '"Edu 5s giúp tôi học lập trình từ con số 0 và tìm được công việc mơ ước chỉ sau 6 tháng. Giảng viên nhiệt tình, nội dung thực tế."', className: 'teams0-content' },
            { name: 'title', children: 'Nguyễn Văn Minh', className: 'teams0-h1' },
            { name: 'content2', children: 'Software Engineer tại FPT Software', className: 'teams0-content' },
          ],
        },
      },
      {
        name: 'elem1',
        className: 'teams0-banner-user-elem',
        titleWrapper: {
          className: 'teams0-content-wrapper',
          children: [
            { name: 'image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*--rVR4hclJYAAAAAAAAAAABjARQnAQ', className: 'teams0-image' },
            { name: 'content', children: '"Khóa học Digital Marketing trên Edu 5s rất chi tiết và thực tế. Doanh thu cửa hàng online của tôi tăng 300% sau khi áp dụng."', className: 'teams0-content' },
            { name: 'title', children: 'Trần Thị Thu Hà', className: 'teams0-h1' },
            { name: 'content2', children: 'Chủ shop thời trang online, TP.HCM', className: 'teams0-content' },
          ],
        },
      },
    ],
  },
};

export const Teams40DataSource = {
  wrapper: { className: 'home-page-wrapper content8-wrapper' },
  page: { className: 'home-page content8' },
  OverPack: { playScale: 0.3 },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      { name: 'image', children: 'https://gw.alipayobjects.com/zos/rmsportal/PiqyziYmvbgAudYfhuBr.svg', className: 'title-image' },
      { name: 'title', children: 'Giảng Viên Nổi Bật', className: 'title-h1' },
    ],
  },
  block: {
    className: 'content-wrapper',
    children: [
      { name: 'block0', md: 6, xs: 24, className: 'content8-block-wrapper', children: { className: 'content8-block', href: '/user/instructors/nguyen-van-an', img: { className: 'content8-img', children: 'https://gw.alipayobjects.com/zos/rmsportal/JahzbVrdHdJlkJjkNsBJ.png' }, title: { className: 'content8-title', children: 'TS. Nguyễn Văn An' }, content: { className: 'content8-content', children: 'Chuyên gia AI & Machine Learning' } } },
      { name: 'block1', md: 6, xs: 24, className: 'content8-block-wrapper', children: { className: 'content8-block', href: '/user/instructors/le-thi-mai', img: { className: 'content8-img', children: 'https://gw.alipayobjects.com/zos/rmsportal/JahzbVrdHdJlkJjkNsBJ.png' }, title: { className: 'content8-title', children: 'ThS. Lê Thị Mai' }, content: { className: 'content8-content', children: 'Chuyên gia Digital Marketing' } } },
      { name: 'block2', md: 6, xs: 24, className: 'content8-block-wrapper', children: { className: 'content8-block', href: '/user/instructors/pham-quoc-dat', img: { className: 'content8-img', children: 'https://gw.alipayobjects.com/zos/rmsportal/JahzbVrdHdJlkJjkNsBJ.png' }, title: { className: 'content8-title', children: 'MBA. Phạm Quốc Đạt' }, content: { className: 'content8-content', children: 'Chuyên gia Kinh doanh & Khởi nghiệp' } } },
      { name: 'block3', md: 6, xs: 24, className: 'content8-block-wrapper', children: { className: 'content8-block', href: '/user/instructors/vu-thi-thu', img: { className: 'content8-img', children: 'https://gw.alipayobjects.com/zos/rmsportal/JahzbVrdHdJlkJjkNsBJ.png' }, title: { className: 'content8-title', children: 'ThS. Vũ Thị Thu' }, content: { className: 'content8-content', children: 'Chuyên gia IELTS & Tiếng Anh' } } },
      { name: 'block4', md: 6, xs: 24, className: 'content8-block-wrapper', children: { className: 'content8-block', href: '/user/instructors/hoang-minh-tuan', img: { className: 'content8-img', children: 'https://gw.alipayobjects.com/zos/rmsportal/JahzbVrdHdJlkJjkNsBJ.png' }, title: { className: 'content8-title', children: 'KS. Hoàng Minh Tuấn' }, content: { className: 'content8-content', children: 'Chuyên gia Web & Mobile Development' } } },
      { name: 'block5', md: 6, xs: 24, className: 'content8-block-wrapper', children: { className: 'content8-block', href: '/user/instructors/ngo-thi-lan', img: { className: 'content8-img', children: 'https://gw.alipayobjects.com/zos/rmsportal/JahzbVrdHdJlkJjkNsBJ.png' }, title: { className: 'content8-title', children: 'ThS. Ngô Thị Lan' }, content: { className: 'content8-content', children: 'Chuyên gia UI/UX Design' } } },
      { name: 'block6', md: 6, xs: 24, className: 'content8-block-wrapper', children: { className: 'content8-block', href: '/user/instructors/tran-van-hung', img: { className: 'content8-img', children: 'https://gw.alipayobjects.com/zos/rmsportal/JahzbVrdHdJlkJjkNsBJ.png' }, title: { className: 'content8-title', children: 'TS. Trần Văn Hùng' }, content: { className: 'content8-content', children: 'Chuyên gia Data Science' } } },
      { name: 'block7', md: 6, xs: 24, className: 'content8-block-wrapper', children: { className: 'content8-block', href: '/user/instructors/dinh-thi-huong', img: { className: 'content8-img', children: 'https://gw.alipayobjects.com/zos/rmsportal/JahzbVrdHdJlkJjkNsBJ.png' }, title: { className: 'content8-title', children: 'MBA. Đinh Thị Hương' }, content: { className: 'content8-content', children: 'Chuyên gia Tài chính & Đầu tư' } } },
    ],
  },
};

export const Content110DataSource = {
  OverPack: {
    className: 'home-page-wrapper content11-wrapper',
    playScale: 0.3,
  },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      {
        name: 'image',
        children: 'https://gw.alipayobjects.com/zos/rmsportal/PiqyziYmvbgAudYfhuBr.svg',
        className: 'title-image',
      },
      { name: 'title', children: 'Học ngay hôm nay', className: 'title-h1' },
      { name: 'content', children: 'Tập trung khám phá những kiến thức mới', className: 'title-content' },
      { name: 'content2', children: 'Nâng cao kiến thức, thành tích của bạn', className: 'title-content' },
    ],
  },
  button: {
    className: '',
    children: { a: { className: 'button', href: '/courses', children: 'Học ngay' } },
  },
};

export const Teams30DataSource = {
  wrapper: { className: 'home-page-wrapper teams3-wrapper' },
  page: { className: 'home-page teams3' },
  OverPack: { playScale: 0.3, className: '' },
  titleWrapper: { className: 'title-wrapper', children: [{ name: 'title', children: 'Đội Ngũ Sáng Lập' }] },
  blockTop: {
    className: 'block-top-wrapper',
    children: [
      {
        name: 'block0', className: 'block-top', md: 8, xs: 24,
        titleWrapper: { children: [
          { name: 'image', className: 'teams3-top-image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*--rVR4hclJYAAAAAAAAAAABjARQnAQ' },
          { name: 'title', className: 'teams3-top-title', children: 'Nguyễn Minh Tuấn' },
          { name: 'content', className: 'teams3-top-job', children: 'CEO & Co-founder' },
          { name: 'content1', className: 'teams3-top-content', children: '10 năm kinh nghiệm trong lĩnh vực EdTech. Cựu kỹ sư Google, đam mê xây dựng nền tảng giáo dục số cho người Việt.' },
        ]},
      },
      {
        name: 'block1', className: 'block-top', md: 8, xs: 24,
        titleWrapper: { children: [
          { name: 'image', className: 'teams3-top-image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*njqxS5Ky7CQAAAAAAAAAAABjARQnAQ' },
          { name: 'title', className: 'teams3-top-title', children: 'Trần Thị Lan Anh' },
          { name: 'content', className: 'teams3-top-job', children: 'CTO & Co-founder' },
          { name: 'content1', className: 'teams3-top-content', children: 'Tiến sĩ Khoa học Máy tính. Chuyên gia về AI và học máy ứng dụng trong giáo dục cá nhân hóa.' },
        ]},
      },
      {
        name: 'block2', className: 'block-top', md: 8, xs: 24,
        titleWrapper: { children: [
          { name: 'image', className: 'teams3-top-image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*--rVR4hclJYAAAAAAAAAAABjARQnAQ' },
          { name: 'title', className: 'teams3-top-title', children: 'Lê Hoàng Nam' },
          { name: 'content', className: 'teams3-top-job', children: 'CPO & Co-founder' },
          { name: 'content1', className: 'teams3-top-content', children: 'MBA Harvard. 8 năm xây dựng sản phẩm giáo dục. Đam mê tạo trải nghiệm học tập đột phá cho người Việt.' },
        ]},
      },
    ],
  },
  block: {
    className: 'block-wrapper',
    gutter: 72,
    children: [
      { name: 'block0', className: 'block', md: 8, xs: 24, image: { name: 'image', className: 'teams3-image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*--rVR4hclJYAAAAAAAAAAABjARQnAQ' }, titleWrapper: { className: 'teams3-textWrapper', children: [{ name: 'title', className: 'teams3-title', children: 'Phạm Thị Hoa' }, { name: 'content', className: 'teams3-job', children: 'Head of Content' }, { name: 'content1', className: 'teams3-content', children: 'Quản lý 200+ giảng viên và chất lượng nội dung.' }] } },
      { name: 'block1', className: 'block', md: 8, xs: 24, image: { name: 'image', className: 'teams3-image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*njqxS5Ky7CQAAAAAAAAAAABjARQnAQ' }, titleWrapper: { className: 'teams3-textWrapper', children: [{ name: 'title', className: 'teams3-title', children: 'Vũ Thanh Tùng' }, { name: 'content', className: 'teams3-job', children: 'Head of Engineering' }, { name: 'content1', className: 'teams3-content', children: 'Kiến trúc hệ thống phục vụ 10.000+ học viên đồng thời.' }] } },
      { name: 'block2', className: 'block', md: 8, xs: 24, image: { name: 'image', className: 'teams3-image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*--rVR4hclJYAAAAAAAAAAABjARQnAQ' }, titleWrapper: { className: 'teams3-textWrapper', children: [{ name: 'title', className: 'teams3-title', children: 'Đỗ Thị Bích' }, { name: 'content', className: 'teams3-job', children: 'Head of Marketing' }, { name: 'content1', className: 'teams3-content', children: 'Xây dựng thương hiệu Edu 5s từ 0 đến 10.000 học viên.' }] } },
    ],
  },
};

export const Teams20DataSource = {
  wrapper: { className: 'home-page-wrapper teams2-wrapper' },
  page: { className: 'home-page teams2' },
  OverPack: { playScale: 0.3, className: '' },
  titleWrapper: { className: 'title-wrapper', children: [{ name: 'title', children: 'Học Viên Tiêu Biểu' }] },
  block: {
    className: 'block-wrapper',
    gutter: 72,
    children: [
      { name: 'block0', className: 'block', md: 8, xs: 24, image: { name: 'image', className: 'teams2-image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*--rVR4hclJYAAAAAAAAAAABjARQnAQ' }, titleWrapper: { className: 'teams2-textWrapper', children: [{ name: 'title', className: 'teams2-title', children: 'Nguyễn Thị Phương' }, { name: 'content', className: 'teams2-job', children: 'Data Analyst tại Vingroup' }, { name: 'content1', className: 'teams2-content', children: 'Học Data Science trên Edu 5s và chuyển ngành thành công.' }] } },
      { name: 'block1', className: 'block', md: 8, xs: 24, image: { name: 'image', className: 'teams2-image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*njqxS5Ky7CQAAAAAAAAAAABjARQnAQ' }, titleWrapper: { className: 'teams2-textWrapper', children: [{ name: 'title', className: 'teams2-title', children: 'Trần Quốc Bảo' }, { name: 'content', className: 'teams2-job', children: 'Frontend Developer tại Tiki' }, { name: 'content1', className: 'teams2-content', children: 'Từ sinh viên kinh tế trở thành lập trình viên nhờ Edu 5s.' }] } },
      { name: 'block2', className: 'block', md: 8, xs: 24, image: { name: 'image', className: 'teams2-image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*--rVR4hclJYAAAAAAAAAAABjARQnAQ' }, titleWrapper: { className: 'teams2-textWrapper', children: [{ name: 'title', className: 'teams2-title', children: 'Lê Thị Kim Anh' }, { name: 'content', className: 'teams2-job', children: 'Marketing Manager tại Shopee' }, { name: 'content1', className: 'teams2-content', children: 'Thăng tiến nhanh nhờ các kỹ năng học được từ Edu 5s.' }] } },
    ],
  },
};

export const Teams10DataSource = {
  wrapper: { className: 'home-page-wrapper teams1-wrapper' },
  page: { className: 'home-page teams1' },
  OverPack: { playScale: 0.3, className: '' },
  titleWrapper: { className: 'title-wrapper', children: [{ name: 'title', children: 'Cố Vấn Chiến Lược' }] },
  block: {
    className: 'block-wrapper',
    children: [
      { name: 'block0', className: 'block', md: 8, xs: 24, titleWrapper: { children: [{ name: 'image', className: 'teams1-image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*--rVR4hclJYAAAAAAAAAAABjARQnAQ' }, { name: 'title', className: 'teams1-title', children: 'GS. Nguyễn Đình Thành' }, { name: 'content', className: 'teams1-job', children: 'Nguyên Thứ trưởng Bộ GD&ĐT' }, { name: 'content1', className: 'teams1-content', children: '30 năm kinh nghiệm trong lĩnh vực giáo dục và chính sách. Định hướng phát triển chương trình học chuẩn quốc tế.' }] } },
      { name: 'block1', className: 'block', md: 8, xs: 24, titleWrapper: { children: [{ name: 'image', className: 'teams1-image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*njqxS5Ky7CQAAAAAAAAAAABjARQnAQ' }, { name: 'title', className: 'teams1-title', children: 'TS. Phạm Việt Hùng' }, { name: 'content', className: 'teams1-job', children: 'Founder Topcoder Vietnam' }, { name: 'content1', className: 'teams1-content', children: 'Chuyên gia hàng đầu về công nghệ và đổi mới sáng tạo. Cố vấn cho nhiều startup EdTech khu vực Đông Nam Á.' }] } },
      { name: 'block2', className: 'block', md: 8, xs: 24, titleWrapper: { children: [{ name: 'image', className: 'teams1-image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*--rVR4hclJYAAAAAAAAAAABjARQnAQ' }, { name: 'title', className: 'teams1-title', children: 'MBA. Trần Thị Bích Ngọc' }, { name: 'content', className: 'teams1-job', children: 'Partner tại McKinsey Vietnam' }, { name: 'content1', className: 'teams1-content', children: 'Chuyên gia chiến lược doanh nghiệp với 15 năm tư vấn các tập đoàn đa quốc gia tại Việt Nam.' }] } },
    ],
  },
};

export const Pricing20DataSource = {
  wrapper: { className: 'home-page-wrapper pricing2-wrapper' },
  page: { className: 'home-page pricing2' },
  OverPack: { playScale: 0.3, className: 'pricing2-content-wrapper' },
  titleWrapper: { className: 'pricing2-title-wrapper', children: [{ name: 'title', children: 'So Sánh Gói Dịch Vụ', className: 'pricing2-title-h1' }] },
  Table: {
    name: 'tabsTitle', size: 'default', className: 'pricing2-table',
    columns: {
      children: [
        { dataIndex: 'name', key: 'name', name: 'empty', childWrapper: { children: [{ name: 'name', children: 'Tính năng' }, { name: 'content', children: ' ' }] } },
        { dataIndex: 'free', key: 'free', name: 'free', childWrapper: { className: 'pricing2-table-name-block', children: [{ name: 'name', className: 'pricing2-table-name', children: 'Miễn Phí' }, { name: 'content', className: 'pricing2-table-money', children: '0đ' }, { name: 'button', children: { href: '/courses?free=true', children: 'Bắt Đầu' } }] } },
        { dataIndex: 'pro', key: 'pro', name: 'pro', childWrapper: { className: 'pricing2-table-name-block', children: [{ name: 'name', className: 'pricing2-table-name', children: 'Pro' }, { name: 'content', className: 'pricing2-table-money', children: '299.000đ' }, { name: 'button', children: { href: '/auth/register?plan=pro', type: 'primary', children: 'Đăng Ký' } }] } },
        { dataIndex: 'enterprise', key: 'enterprise', name: 'enterprise', childWrapper: { className: 'pricing2-table-name-block', children: [{ name: 'name', className: 'pricing2-table-name', children: 'Doanh Nghiệp' }, { name: 'content', className: 'pricing2-table-money', children: 'Liên hệ' }, { name: 'button', children: { href: '/enterprise', children: 'Tư Vấn' } }] } },
      ],
    },
    dataSource: {
      children: [
        { name: 'list0', children: [{ className: 'pricing2-table-content-name', name: 'name', children: 'Số khóa học' }, { children: '50+ khóa', name: 'content0', className: 'pricing2-table-content' }, { children: '500+ khóa', name: 'content1', className: 'pricing2-table-content' }, { children: 'Không giới hạn', name: 'content2', className: 'pricing2-table-content' }] },
        { name: 'list1', children: [{ className: 'pricing2-table-content-name', name: 'name', children: 'Học offline' }, { children: '-', name: 'content0', className: 'pricing2-table-content' }, { children: 'https://gw.alipayobjects.com/zos/basement_prod/14ce3060-34e6-4b30-9a45-1a6b95542310.svg', name: 'content1', className: 'pricing2-table-content' }, { children: 'https://gw.alipayobjects.com/zos/basement_prod/14ce3060-34e6-4b30-9a45-1a6b95542310.svg', name: 'content2', className: 'pricing2-table-content' }] },
        { name: 'list2', children: [{ className: 'pricing2-table-content-name', name: 'name', children: 'Chứng chỉ' }, { children: 'Cơ bản', name: 'content0', className: 'pricing2-table-content' }, { children: 'Được công nhận', name: 'content1', className: 'pricing2-table-content' }, { children: 'Tùy chỉnh', name: 'content2', className: 'pricing2-table-content' }] },
        { name: 'list3', children: [{ className: 'pricing2-table-content-name', name: 'name', children: 'Hỗ trợ 1-1' }, { children: '-', name: 'content0', className: 'pricing2-table-content' }, { children: '1 buổi/tháng', name: 'content1', className: 'pricing2-table-content' }, { children: 'Không giới hạn', name: 'content2', className: 'pricing2-table-content' }] },
        { name: 'list4', children: [{ className: 'pricing2-table-content-name', name: 'name', children: 'Lộ trình AI' }, { children: '-', name: 'content0', className: 'pricing2-table-content' }, { children: 'https://gw.alipayobjects.com/zos/basement_prod/14ce3060-34e6-4b30-9a45-1a6b95542310.svg', name: 'content1', className: 'pricing2-table-content' }, { children: 'https://gw.alipayobjects.com/zos/basement_prod/14ce3060-34e6-4b30-9a45-1a6b95542310.svg', name: 'content2', className: 'pricing2-table-content' }] },
        { name: 'list5', children: [{ className: 'pricing2-table-content-name', name: 'name', children: 'Quản lý nhóm' }, { children: '-', name: 'content0', className: 'pricing2-table-content' }, { children: '-', name: 'content1', className: 'pricing2-table-content' }, { children: 'https://gw.alipayobjects.com/zos/basement_prod/14ce3060-34e6-4b30-9a45-1a6b95542310.svg', name: 'content2', className: 'pricing2-table-content' }] },
      ],
    },
  },
};

export const Feature80DataSource = {
  wrapper: { className: 'home-page-wrapper feature8-wrapper' },
  page: { className: 'home-page feature8' },
  OverPack: { playScale: 0.3 },
  titleWrapper: {
    className: 'feature8-title-wrapper',
    children: [
      { name: 'title', className: 'feature8-title-h1', children: 'Bắt Đầu Học Chỉ Trong 4 Bước' },
      { name: 'content', className: 'feature8-title-content', children: 'Đơn giản, nhanh chóng – bắt đầu hành trình học tập ngay hôm nay' },
    ],
  },
  childWrapper: {
    className: 'feature8-button-wrapper',
    children: [{ name: 'button', className: 'feature8-button', href: '/auth/register', children: 'Bắt Đầu Ngay' }],
  },
  Carousel: {
    dots: false, className: 'feature8-carousel',
    wrapper: { className: 'feature8-block-wrapper' },
    children: {
      className: 'feature8-block',
      titleWrapper: { className: 'feature8-carousel-title-wrapper', title: { className: 'feature8-carousel-title' } },
      children: [
        {
          name: 'block0', className: 'feature8-block-row', gutter: 120,
          title: { className: 'feature8-carousel-title-block', children: 'Lộ trình học tập đơn giản' },
          children: [
            { className: 'feature8-block-col', md: 6, xs: 24, name: 'child0', arrow: { className: 'feature8-block-arrow', children: 'https://gw.alipayobjects.com/zos/basement_prod/167bee48-fbc0-436a-ba9e-c116b4044293.svg' }, children: { className: 'feature8-block-child', children: [{ name: 'image', className: 'feature8-block-image', children: 'https://gw.alipayobjects.com/zos/basement_prod/d8933673-1463-438a-ac43-1a8f193ebf34.svg' }, { name: 'title', className: 'feature8-block-title', children: 'Đăng Ký Tài Khoản' }, { name: 'content', className: 'feature8-block-content', children: 'Tạo tài khoản miễn phí trong 30 giây' }] } },
            { className: 'feature8-block-col', md: 6, xs: 24, name: 'child1', arrow: { className: 'feature8-block-arrow', children: 'https://gw.alipayobjects.com/zos/basement_prod/167bee48-fbc0-436a-ba9e-c116b4044293.svg' }, children: { className: 'feature8-block-child', children: [{ name: 'image', className: 'feature8-block-image', children: 'https://gw.alipayobjects.com/zos/basement_prod/d8933673-1463-438a-ac43-1a8f193ebf34.svg' }, { name: 'title', className: 'feature8-block-title', children: 'Chọn Khóa Học' }, { name: 'content', className: 'feature8-block-content', children: 'AI gợi ý khóa học phù hợp với mục tiêu của bạn' }] } },
            { className: 'feature8-block-col', md: 6, xs: 24, name: 'child2', arrow: { className: 'feature8-block-arrow', children: 'https://gw.alipayobjects.com/zos/basement_prod/167bee48-fbc0-436a-ba9e-c116b4044293.svg' }, children: { className: 'feature8-block-child', children: [{ name: 'image', className: 'feature8-block-image', children: 'https://gw.alipayobjects.com/zos/basement_prod/d8933673-1463-438a-ac43-1a8f193ebf34.svg' }, { name: 'title', className: 'feature8-block-title', children: 'Học Theo Lịch' }, { name: 'content', className: 'feature8-block-content', children: 'Học theo tốc độ của bạn, mọi lúc mọi nơi' }] } },
            { className: 'feature8-block-col', md: 6, xs: 24, name: 'child3', arrow: { className: 'feature8-block-arrow', children: 'https://gw.alipayobjects.com/zos/basement_prod/167bee48-fbc0-436a-ba9e-c116b4044293.svg' }, children: { className: 'feature8-block-child', children: [{ name: 'image', className: 'feature8-block-image', children: 'https://gw.alipayobjects.com/zos/basement_prod/d8933673-1463-438a-ac43-1a8f193ebf34.svg' }, { name: 'title', className: 'feature8-block-title', children: 'Nhận Chứng Chỉ' }, { name: 'content', className: 'feature8-block-content', children: 'Hoàn thành và nhận chứng chỉ được công nhận' }] } },
          ],
        },
      ],
    },
  },
};

export const Feature50DataSource = {
  wrapper: { className: 'home-page-wrapper content7-wrapper' },
  page: { className: 'home-page content7' },
  OverPack: {},
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      { name: 'title', children: 'Học Trên Mọi Thiết Bị', className: 'title-h1' },
      { name: 'content', children: 'Đồng bộ tiến trình học tập liền mạch trên điện thoại, máy tính bảng và máy tính' },
    ],
  },
  tabsWrapper: { className: 'content7-tabs-wrapper' },
  block: {
    children: [
      {
        name: 'block0',
        tag: { className: 'content7-tag', text: { children: 'ĐIỆN THOẠI', className: 'content7-tag-name' }, icon: { children: 'mobile' } },
        content: {
          className: 'content7-content',
          text: { className: 'content7-text', md: 14, xs: 24, children: (<span><h3>Học Mọi Lúc</h3><p>Ứng dụng iOS và Android tối ưu hóa cho màn hình nhỏ. Xem video, làm bài tập, trao đổi với giảng viên ngay trên điện thoại.</p><br /><h3>Học Offline</h3><p>Tải bài học xuống để học khi không có internet. Hoàn hảo cho những chuyến đi công tác hay di chuyển.</p><br /><h3>Thông Báo Thông Minh</h3>Nhắc nhở học tập và cập nhật khóa học mới ngay trên điện thoại của bạn.</span>) },
          img: { className: 'content7-img', children: 'https://zos.alipayobjects.com/rmsportal/xBrUaDROgtFBRRL.png', md: 10, xs: 24 },
        },
      },
      {
        name: 'block1',
        tag: { className: 'content7-tag', icon: { children: 'tablet' }, text: { className: 'content7-tag-name', children: 'MÁY TÍNH BẢNG' } },
        content: {
          className: 'content7-content',
          text: { className: 'content7-text', md: 14, xs: 24, children: (<span><h3>Màn Hình Rộng</h3><p>Trải nghiệm học tập tuyệt vời trên màn hình lớn. Xem bài giảng chi tiết, code cùng lúc với video hướng dẫn.</p><br /><h3>Bút Stylus Hỗ Trợ</h3><p>Ghi chú tay, vẽ sơ đồ và làm bài tập trực tiếp trên màn hình cảm ứng.</p><br /><h3>Chế Độ Split Screen</h3>Học và thực hành song song, tăng hiệu quả tiếp thu kiến thức.</span>) },
          img: { className: 'content7-img', md: 10, xs: 24, children: 'https://zos.alipayobjects.com/rmsportal/xBrUaDROgtFBRRL.png' },
        },
      },
      {
        name: 'block2',
        tag: { className: 'content7-tag', text: { children: 'MÁY TÍNH', className: 'content7-tag-name' }, icon: { children: 'laptop' } },
        content: {
          className: 'content7-content',
          text: { className: 'content7-text', md: 14, xs: 24, children: (<span><h3>Trình Duyệt Web</h3><p>Không cần cài đặt, truy cập ngay trên trình duyệt. Hỗ trợ Chrome, Firefox, Safari và Edge.</p><br /><h3>Môi Trường Lập Trình</h3><p>Tích hợp IDE online, chạy code ngay trong trình duyệt mà không cần cài đặt phần mềm.</p><br /><h3>Tốc Độ Cao</h3>Phát video 4K, tải tài liệu nhanh chóng với hạ tầng CDN toàn cầu.</span>) },
          img: { className: 'content7-img', md: 10, xs: 24, children: 'https://zos.alipayobjects.com/rmsportal/xBrUaDROgtFBRRL.png' },
        },
      },
    ],
  },
};

export const Feature40DataSource = {
  wrapper: { className: 'home-page-wrapper content6-wrapper' },
  OverPack: { className: 'home-page content6' },
  textWrapper: { className: 'content6-text', xs: 24, md: 10 },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      { name: 'title', children: 'Tại Sao Chọn Edu 5s?', className: 'title-h1' },
      { name: 'content', className: 'title-content', children: 'Nền tảng học trực tuyến được thiết kế đặc biệt cho người Việt' },
    ],
  },
  img: { children: 'https://zos.alipayobjects.com/rmsportal/VHGOVdYyBwuyqCx.png', className: 'content6-img', xs: 24, md: 14 },
  block: {
    children: [
      { name: 'block0', img: { children: 'https://zos.alipayobjects.com/rmsportal/NKBELAOuuKbofDD.png', className: 'content6-icon' }, title: { className: 'content6-title', children: 'Nội Dung Chất Lượng Cao' }, content: { className: 'content6-content', children: 'Video 4K, âm thanh rõ ràng, phụ đề tiếng Việt. Giảng viên được tuyển chọn kỹ lưỡng với kinh nghiệm thực tế.' } },
      { name: 'block1', img: { className: 'content6-icon', children: 'https://zos.alipayobjects.com/rmsportal/xMSBjgxBhKfyMWX.png' }, title: { className: 'content6-title', children: 'AI Cá Nhân Hóa' }, content: { className: 'content6-content', children: 'Hệ thống AI phân tích hành vi học tập và đề xuất lộ trình phù hợp nhất với mục tiêu và tốc độ học của bạn.' } },
      { name: 'block2', img: { className: 'content6-icon', children: 'https://zos.alipayobjects.com/rmsportal/MNdlBNhmDBLuzqp.png' }, title: { className: 'content6-title', children: 'Cộng Đồng Sôi Động' }, content: { className: 'content6-content', children: 'Kết nối với 10.000+ học viên, trao đổi kinh nghiệm, hỗ trợ nhau trong các diễn đàn và nhóm học tập.' } },
    ],
  },
};

export const Feature30DataSource = {
  wrapper: { className: 'home-page-wrapper content3-wrapper' },
  page: { className: 'home-page content3' },
  OverPack: { playScale: 0.3 },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      { name: 'title', children: 'Danh Mục Khóa Học', className: 'title-h1' },
      { name: 'content', className: 'title-content', children: 'Hơn 500 khóa học từ cơ bản đến nâng cao trong nhiều lĩnh vực' },
    ],
  },
  block: {
    className: 'content3-block-wrapper',
    children: [
      { name: 'block0', className: 'content3-block', md: 8, xs: 24, children: { href: '/courses?category=tech', icon: { className: 'content3-icon', children: 'https://zos.alipayobjects.com/rmsportal/ScHBSdwpTkAHZkJ.png' }, textWrapper: { className: 'content3-text' }, title: { className: 'content3-title', children: 'Lập Trình & Công Nghệ' }, content: { className: 'content3-content', children: 'Python, JavaScript, React, Node.js, AI/ML, DevOps và nhiều hơn.' } } },
      { name: 'block1', className: 'content3-block', md: 8, xs: 24, children: { href: '/courses?category=business', icon: { className: 'content3-icon', children: 'https://zos.alipayobjects.com/rmsportal/NKBELAOuuKbofDD.png' }, textWrapper: { className: 'content3-text' }, title: { className: 'content3-title', children: 'Kinh Doanh & Marketing' }, content: { className: 'content3-content', children: 'Digital Marketing, SEO, Content Marketing, Quản trị doanh nghiệp.' } } },
      { name: 'block2', className: 'content3-block', md: 8, xs: 24, children: { href: '/courses?category=design', icon: { className: 'content3-icon', children: 'https://zos.alipayobjects.com/rmsportal/xMSBjgxBhKfyMWX.png' }, textWrapper: { className: 'content3-text' }, title: { className: 'content3-title', children: 'Thiết Kế Sáng Tạo' }, content: { className: 'content3-content', children: 'UI/UX Design, Graphic Design, Video Editing, Motion Design.' } } },
      { name: 'block3', className: 'content3-block', md: 8, xs: 24, children: { href: '/courses?category=language', icon: { className: 'content3-icon', children: 'https://zos.alipayobjects.com/rmsportal/MNdlBNhmDBLuzqp.png' }, textWrapper: { className: 'content3-text' }, title: { className: 'content3-title', children: 'Ngoại Ngữ' }, content: { className: 'content3-content', children: 'Tiếng Anh, IELTS, TOEIC, Tiếng Nhật, Tiếng Hàn, Tiếng Trung.' } } },
      { name: 'block4', className: 'content3-block', md: 8, xs: 24, children: { href: '/courses?category=finance', icon: { className: 'content3-icon', children: 'https://zos.alipayobjects.com/rmsportal/UsUmoBRyLvkIQeO.png' }, textWrapper: { className: 'content3-text' }, title: { className: 'content3-title', children: 'Tài Chính & Đầu Tư' }, content: { className: 'content3-content', children: 'Chứng khoán, Bất động sản, Crypto, Quản lý tài chính cá nhân.' } } },
      { name: 'block5', className: 'content3-block', md: 8, xs: 24, children: { href: '/courses?category=softskill', icon: { className: 'content3-icon', children: 'https://zos.alipayobjects.com/rmsportal/ipwaQLBLflRfUrg.png' }, textWrapper: { className: 'content3-text' }, title: { className: 'content3-title', children: 'Kỹ Năng Mềm' }, content: { className: 'content3-content', children: 'Leadership, Communication, Time Management, Critical Thinking.' } } },
    ],
  },
};

export const Content130DataSource = {
  OverPack: { className: 'home-page-wrapper content13-wrapper', playScale: 0.3 },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      { name: 'image', children: 'https://gw.alipayobjects.com/zos/rmsportal/PiqyziYmvbgAudYfhuBr.svg', className: 'title-image' },
      { name: 'title', children: 'Câu Chuyện Thành Công', className: 'title-h1' },
      { name: 'content', children: 'Hàng nghìn học viên đã thay đổi cuộc đời nhờ Edu 5s. Từ người mới bắt đầu đến chuyên gia, chúng tôi đồng hành cùng bạn trên mọi chặng đường.', className: 'title-content' },
      { name: 'content2', children: '🏆 Top 10 Startup EdTech Việt Nam 2024 | 4.9/5 đánh giá từ học viên', className: 'title-content' },
    ],
  },
};

export const Content120DataSource = {
  wrapper: { className: 'home-page-wrapper content12-wrapper' },
  page: { className: 'home-page content12' },
  OverPack: { playScale: 0.3, className: '' },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      { name: 'image', children: 'https://gw.alipayobjects.com/zos/rmsportal/PiqyziYmvbgAudYfhuBr.svg', className: 'title-image' },
      { name: 'title', children: 'Đối Tác & Nhà Tài Trợ', className: 'title-h1' },
    ],
  },
  block: {
    className: 'img-wrapper',
    children: [
      { name: 'block0', className: 'block', md: 8, xs: 24, children: { wrapper: { className: 'block-content' }, img: { children: 'https://gw.alipayobjects.com/zos/rmsportal/TFicUVisNHTOEeMYXuQF.svg' } } },
      { name: 'block1', className: 'block', md: 8, xs: 24, children: { wrapper: { className: 'block-content' }, img: { children: 'https://gw.alipayobjects.com/zos/rmsportal/hkLGkrlCEkGZeMQlnEkD.svg' } } },
      { name: 'block2', className: 'block', md: 8, xs: 24, children: { wrapper: { className: 'block-content' }, img: { children: 'https://gw.alipayobjects.com/zos/rmsportal/bqyPRSZmhvrsfJrBvASi.svg' } } },
      { name: 'block3', className: 'block', md: 8, xs: 24, children: { wrapper: { className: 'block-content' }, img: { children: 'https://gw.alipayobjects.com/zos/rmsportal/UcsyszzOabdCYDkoPPnM.svg' } } },
      { name: 'block4', className: 'block', md: 8, xs: 24, children: { wrapper: { className: 'block-content' }, img: { children: 'https://gw.alipayobjects.com/zos/rmsportal/kRBeaICGexAmVjqBEqgw.svg' } } },
      { name: 'block5', className: 'block', md: 8, xs: 24, children: { wrapper: { className: 'block-content' }, img: { children: 'https://gw.alipayobjects.com/zos/rmsportal/ftBIiyJcCHpHEioRvPsV.svg' } } },
    ],
  },
};

export const Feature70DataSource = {
  wrapper: { className: 'home-page-wrapper feature7-wrapper' },
  page: { className: 'home-page feature7' },
  OverPack: { playScale: 0.3 },
  titleWrapper: {
    className: 'feature7-title-wrapper',
    children: [
      { name: 'title', className: 'feature7-title-h1', children: 'Tính Năng Nổi Bật' },
      { name: 'content', className: 'feature7-title-content', children: 'Công nghệ hiện đại phục vụ trải nghiệm học tập tốt nhất' },
    ],
  },
  blockWrapper: {
    className: 'feature7-block-wrapper', gutter: 24,
    children: [
      { md: 6, xs: 24, name: 'block0', className: 'feature7-block', children: { className: 'feature7-block-group', children: [{ name: 'image', className: 'feature7-block-image', children: 'https://gw.alipayobjects.com/zos/basement_prod/e339fc34-b022-4cde-9607-675ca9e05231.svg' }, { name: 'title', className: 'feature7-block-title', children: 'Video 4K HD' }, { name: 'content', className: 'feature7-block-content', children: 'Bài giảng chất lượng cao với phụ đề tiếng Việt' }] } },
      { md: 6, xs: 24, name: 'block1', className: 'feature7-block', children: { className: 'feature7-block-group', children: [{ name: 'image', className: 'feature7-block-image', children: 'https://gw.alipayobjects.com/zos/basement_prod/e339fc34-b022-4cde-9607-675ca9e05231.svg' }, { name: 'title', className: 'feature7-block-title', children: 'IDE Online' }, { name: 'content', className: 'feature7-block-content', children: 'Viết và chạy code ngay trên trình duyệt' }] } },
      { md: 6, xs: 24, name: 'block2', className: 'feature7-block', children: { className: 'feature7-block-group', children: [{ name: 'image', className: 'feature7-block-image', children: 'https://gw.alipayobjects.com/zos/basement_prod/e339fc34-b022-4cde-9607-675ca9e05231.svg' }, { name: 'title', className: 'feature7-block-title', children: 'Quiz Thông Minh' }, { name: 'content', className: 'feature7-block-content', children: 'Bài kiểm tra củng cố kiến thức sau mỗi bài học' }] } },
      { md: 6, xs: 24, name: 'block3', className: 'feature7-block', children: { className: 'feature7-block-group', children: [{ name: 'image', className: 'feature7-block-image', children: 'https://gw.alipayobjects.com/zos/basement_prod/e339fc34-b022-4cde-9607-675ca9e05231.svg' }, { name: 'title', className: 'feature7-block-title', children: 'Forum Q&A' }, { name: 'content', className: 'feature7-block-content', children: 'Đặt câu hỏi và nhận giải đáp từ giảng viên, cộng đồng' }] } },
      { md: 6, xs: 24, name: 'block4', className: 'feature7-block', children: { className: 'feature7-block-group', children: [{ name: 'image', className: 'feature7-block-image', children: 'https://gw.alipayobjects.com/zos/basement_prod/e339fc34-b022-4cde-9607-675ca9e05231.svg' }, { name: 'title', className: 'feature7-block-title', children: 'Chứng Chỉ Số' }, { name: 'content', className: 'feature7-block-content', children: 'Chứng chỉ blockchain, chia sẻ lên LinkedIn dễ dàng' }] } },
      { md: 6, xs: 24, name: 'block5', className: 'feature7-block', children: { className: 'feature7-block-group', children: [{ name: 'image', className: 'feature7-block-image', children: 'https://gw.alipayobjects.com/zos/basement_prod/e339fc34-b022-4cde-9607-675ca9e05231.svg' }, { name: 'title', className: 'feature7-block-title', children: 'Live Session' }, { name: 'content', className: 'feature7-block-content', children: 'Học trực tiếp với giảng viên qua webinar hàng tuần' }] } },
      { md: 6, xs: 24, name: 'block6', className: 'feature7-block', children: { className: 'feature7-block-group', children: [{ name: 'image', className: 'feature7-block-image', children: 'https://gw.alipayobjects.com/zos/basement_prod/e339fc34-b022-4cde-9607-675ca9e05231.svg' }, { name: 'title', className: 'feature7-block-title', children: 'Project Thực Tế' }, { name: 'content', className: 'feature7-block-content', children: 'Thực hành với dự án thực tế, xây dựng portfolio' }] } },
      { md: 6, xs: 24, name: 'block7', className: 'feature7-block', children: { className: 'feature7-block-group', children: [{ name: 'image', className: 'feature7-block-image', children: 'https://gw.alipayobjects.com/zos/basement_prod/e339fc34-b022-4cde-9607-675ca9e05231.svg' }, { name: 'title', className: 'feature7-block-title', children: 'Học Offline' }, { name: 'content', className: 'feature7-block-content', children: 'Tải bài học xem khi không có kết nối internet' }] } },
    ],
  },
};

export const Feature00DataSource = {
  wrapper: { className: 'home-page-wrapper content0-wrapper' },
  page: { className: 'home-page content0' },
  OverPack: { playScale: 0.3, className: '' },
  titleWrapper: { className: 'title-wrapper', children: [{ name: 'title', children: 'Dịch Vụ Của Chúng Tôi' }] },
  childWrapper: {
    className: 'content0-block-wrapper',
    children: [
      { name: 'block0', className: 'content0-block', md: 8, xs: 24, children: { className: 'content0-block-item', href: '/courses', children: [{ name: 'image', className: 'content0-block-icon', children: 'https://zos.alipayobjects.com/rmsportal/WBnVOjtIlGWbzyQivuyq.png' }, { name: 'title', className: 'content0-block-title', children: 'Khóa Học Trực Tuyến' }, { name: 'content', children: '500+ khóa học từ cơ bản đến nâng cao, học theo tốc độ của bạn' }] } },
      { name: 'block1', className: 'content0-block', md: 8, xs: 24, children: { className: 'content0-block-item', href: '/user/instructors', children: [{ name: 'image', className: 'content0-block-icon', children: 'https://zos.alipayobjects.com/rmsportal/YPMsLQuCEXtuEkmXTTdk.png' }, { name: 'title', className: 'content0-block-title', children: 'Mentoring 1-1' }, { name: 'content', children: 'Kết nối trực tiếp với giảng viên và mentor chuyên nghiệp' }] } },
      { name: 'block2', className: 'content0-block', md: 8, xs: 24, children: { className: 'content0-block-item', href: '/enterprise', children: [{ name: 'image', className: 'content0-block-icon', children: 'https://zos.alipayobjects.com/rmsportal/EkXWVvAaFJKCzhMmQYiX.png' }, { name: 'title', className: 'content0-block-title', children: 'Đào Tạo Doanh Nghiệp' }, { name: 'content', children: 'Giải pháp đào tạo nội bộ tùy chỉnh cho doanh nghiệp' }] } },
    ],
  },
};

export const Feature60DataSource = {
  wrapper: { className: 'home-page-wrapper feature6-wrapper' },
  OverPack: { className: 'home-page feature6', playScale: 0.3 },
  Carousel: {
    className: 'feature6-content', dots: false,
    wrapper: { className: 'feature6-content-wrapper' },
    titleWrapper: { className: 'feature6-title-wrapper', barWrapper: { className: 'feature6-title-bar-wrapper', children: { className: 'feature6-title-bar' } }, title: { className: 'feature6-title' } },
    children: [
      {
        title: { className: 'feature6-title-text', children: 'Thống Kê Edu 5s' },
        className: 'feature6-item', name: 'block0',
        children: [
          { md: 8, xs: 24, className: 'feature6-number-wrapper', name: 'child0', number: { className: 'feature6-number', unit: { className: 'feature6-unit', children: 'K+' }, toText: true, children: '10' }, children: { className: 'feature6-text', children: 'Học viên đang học' } },
          { md: 8, xs: 24, className: 'feature6-number-wrapper', name: 'child1', number: { className: 'feature6-number', unit: { className: 'feature6-unit', children: '+' }, toText: true, children: '500' }, children: { className: 'feature6-text', children: 'Khóa học chất lượng' } },
          { md: 8, xs: 24, className: 'feature6-number-wrapper', name: 'child2', number: { className: 'feature6-number', unit: { className: 'feature6-unit', children: '+' }, toText: true, children: '200' }, children: { className: 'feature6-text', children: 'Giảng viên chuyên gia' } },
        ],
      },
      {
        title: { className: 'feature6-title-text', children: 'Chất Lượng Đào Tạo' },
        className: 'feature6-item', name: 'block1',
        children: [
          { md: 8, xs: 24, name: 'child0', className: 'feature6-number-wrapper', number: { className: 'feature6-number', unit: { className: 'feature6-unit', children: '%' }, toText: true, children: '98' }, children: { className: 'feature6-text', children: 'Học viên hài lòng' } },
          { md: 8, xs: 24, name: 'child1', className: 'feature6-number-wrapper', number: { className: 'feature6-number', unit: { className: 'feature6-unit', children: '%' }, toText: true, children: '85' }, children: { className: 'feature6-text', children: 'Tìm được việc sau 6 tháng' } },
          { md: 8, xs: 24, name: 'child2', className: 'feature6-number-wrapper', number: { className: 'feature6-number', unit: { className: 'feature6-unit', children: 'K+' }, toText: true, children: '50' }, children: { className: 'feature6-text', children: 'Chứng chỉ đã cấp' } },
        ],
      },
    ],
  },
};

export const Contact00DataSource = {
  wrapper: { className: 'home-page-wrapper content10-wrapper' },
  Content: {
    className: 'icon-wrapper',
    children: {
      icon: { className: 'icon', children: 'https://gw.alipayobjects.com/zos/rmsportal/zIUVomgdcKEKcnnQdOzw.svg', name: 'Địa chỉ' },
      iconShadow: { className: 'icon-shadow', children: 'https://gw.alipayobjects.com/zos/rmsportal/WIePwurYppfVvDNASZRN.svg', name: 'Shadow' },
      url: { children: 'https://maps.google.com', name: 'Bản đồ' },
      title: { children: 'Văn phòng Edu 5s', name: 'Tiêu đề' },
      content: { children: '123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh | Mở cửa: 8:00 - 18:00', name: 'Nội dung' },
    },
  },
};

export const Content90DataSource = {
  wrapper: { className: 'home-page-wrapper content9-wrapper' },
  page: { className: 'home-page content9' },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      { name: 'image', children: 'https://gw.alipayobjects.com/zos/rmsportal/PiqyziYmvbgAudYfhuBr.svg', className: 'title-image' },
      { name: 'title', children: 'Hành Trình Phát Triển', className: 'title-h1' },
    ],
  },
  block: {
    className: 'timeline',
    children: [
      { name: 'block0', className: 'block-wrapper', playScale: 0.3, children: { imgWrapper: { className: 'image-wrapper' }, textWrapper: { className: 'text-wrapper' }, img: { className: 'block-img', children: 'https://gw.alipayobjects.com/zos/rmsportal/SlFgHDtOTLzccvFrQHLg.png' }, icon: { className: 'block-icon', children: 'https://gw.alipayobjects.com/zos/rmsportal/qJnGrvjXPxdKETlVSrbe.svg' }, name: { className: 'block-name', children: 'Thành lập' }, post: { className: 'block-post', children: 'TP.HCM, Việt Nam' }, time: { className: 'block-time', children: '01/2022' }, title: { className: 'block-title', children: 'Edu 5s Ra Đời' }, content: { className: 'block-content', children: 'Khởi động với đội ngũ 5 người và 50 khóa học đầu tiên.' } } },
      { name: 'block1', className: 'block-wrapper', playScale: 0.3, children: { imgWrapper: { className: 'image-wrapper' }, textWrapper: { className: 'text-wrapper' }, img: { className: 'block-img', children: 'https://gw.alipayobjects.com/zos/rmsportal/SlFgHDtOTLzccvFrQHLg.png' }, icon: { className: 'block-icon', children: 'https://gw.alipayobjects.com/zos/rmsportal/QviGtUPvTFxdhsTUAacr.svg' }, name: { className: 'block-name', children: 'Gọi vốn' }, post: { className: 'block-post', children: 'Series A' }, time: { className: 'block-time', children: '06/2022' }, title: { className: 'block-title', children: 'Huy Động 2 Triệu USD' }, content: { className: 'block-content', children: 'Nhận đầu tư từ các quỹ EdTech hàng đầu Đông Nam Á.' } } },
      { name: 'block2', className: 'block-wrapper', playScale: 0.3, children: { imgWrapper: { className: 'image-wrapper' }, textWrapper: { className: 'text-wrapper' }, img: { className: 'block-img', children: 'https://gw.alipayobjects.com/zos/rmsportal/SlFgHDtOTLzccvFrQHLg.png' }, icon: { className: 'block-icon', children: 'https://gw.alipayobjects.com/zos/rmsportal/QviGtUPvTFxdhsTUAacr.svg' }, name: { className: 'block-name', children: 'Cột mốc' }, post: { className: 'block-post', children: 'Toàn quốc' }, time: { className: 'block-time', children: '12/2023' }, title: { className: 'block-title', children: '10.000 Học Viên' }, content: { className: 'block-content', children: 'Đạt mốc 10.000 học viên, 300 khóa học, Top 10 EdTech Việt Nam.' } } },
      { name: 'block3', className: 'block-wrapper', playScale: 0.3, children: { imgWrapper: { className: 'image-wrapper' }, textWrapper: { className: 'text-wrapper' }, img: { className: 'block-img', children: 'https://gw.alipayobjects.com/zos/rmsportal/SlFgHDtOTLzccvFrQHLg.png' }, icon: { className: 'block-icon', children: 'https://gw.alipayobjects.com/zos/rmsportal/agOOBdKEIJlQhfeYhHJc.svg' }, name: { className: 'block-name', children: 'Tương lai' }, post: { className: 'block-post', children: 'Đông Nam Á' }, time: { className: 'block-time', children: '2024+' }, title: { className: 'block-title', children: 'Mở Rộng Khu Vực' }, content: { className: 'block-content', children: 'Ra mắt phiên bản tiếng Anh, mở rộng sang Singapore, Thailand.' } } },
    ],
  },
};

export const Content50DataSource = {
  wrapper: { className: 'home-page-wrapper content5-wrapper' },
  page: { className: 'home-page content5' },
  OverPack: { playScale: 0.3, className: '' },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      { name: 'title', children: 'Khóa Học Nổi Bật', className: 'title-h1' },
      { name: 'content', className: 'title-content', children: 'Được đánh giá cao nhất bởi cộng đồng học viên Edu 5s' },
    ],
  },
  block: {
    className: 'content5-img-wrapper', gutter: 16,
    children: [
      { name: 'block0', className: 'block', md: 6, xs: 24, children: { wrapper: { className: 'content5-block-content', href: '/courses/python-co-ban' }, img: { children: 'https://t.alipayobjects.com/images/rmsweb/T11aVgXc4eXXXXXXXX.svg' }, content: { children: 'Python cho người mới bắt đầu' } } },
      { name: 'block1', className: 'block', md: 6, xs: 24, children: { wrapper: { className: 'content5-block-content', href: '/courses/ielts-7-0' }, img: { children: 'https://zos.alipayobjects.com/rmsportal/faKjZtrmIbwJvVR.svg' }, content: { children: 'IELTS 7.0 trong 3 tháng' } } },
      { name: 'block2', className: 'block', md: 6, xs: 24, children: { wrapper: { className: 'content5-block-content', href: '/courses/digital-marketing-a-z' }, img: { children: 'https://t.alipayobjects.com/images/rmsweb/T11aVgXc4eXXXXXXXX.svg' }, content: { children: 'Digital Marketing từ A-Z' } } },
      { name: 'block3', className: 'block', md: 6, xs: 24, children: { wrapper: { className: 'content5-block-content', href: '/courses/uiux-figma' }, img: { children: 'https://zos.alipayobjects.com/rmsportal/faKjZtrmIbwJvVR.svg' }, content: { children: 'UI/UX Design với Figma' } } },
      { name: 'block4', className: 'block', md: 6, xs: 24, children: { wrapper: { className: 'content5-block-content', href: '/courses/react-nextjs' }, img: { children: 'https://t.alipayobjects.com/images/rmsweb/T11aVgXc4eXXXXXXXX.svg' }, content: { children: 'React.js & Next.js' } } },
      { name: 'block5', className: 'block', md: 6, xs: 24, children: { wrapper: { className: 'content5-block-content', href: '/courses/machine-learning-co-ban' }, img: { children: 'https://zos.alipayobjects.com/rmsportal/faKjZtrmIbwJvVR.svg' }, content: { children: 'Machine Learning cơ bản' } } },
      { name: 'block6', className: 'block', md: 6, xs: 24, children: { wrapper: { className: 'content5-block-content', href: '/courses/quan-ly-tai-chinh' }, img: { children: 'https://t.alipayobjects.com/images/rmsweb/T11aVgXc4eXXXXXXXX.svg' }, content: { children: 'Quản lý tài chính cá nhân' } } },
      { name: 'block7', className: 'block', md: 6, xs: 24, children: { wrapper: { className: 'content5-block-content', href: '/courses/khoi-nghiep-startup' }, img: { children: 'https://zos.alipayobjects.com/rmsportal/faKjZtrmIbwJvVR.svg' }, content: { children: 'Khởi nghiệp & Startup' } } },
    ],
  },
};

export const Content40DataSource = {
  wrapper: { className: 'home-page-wrapper content4-wrapper' },
  page: { className: 'home-page content4' },
  OverPack: { playScale: 0.3, className: '' },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      { name: 'title', children: 'Trải Nghiệm Nền Tảng Edu 5s', className: 'title-h1' },
      { name: 'content', className: 'title-content content4-title-content', children: 'Xem video giới thiệu để hiểu hơn về cách Edu 5s thay đổi việc học của bạn' },
    ],
  },
  video: {
    className: 'content4-video',
    children: { video: 'https://os.alipayobjects.com/rmsportal/EejaUGsyExkXyXr.mp4', image: 'https://zos.alipayobjects.com/rmsportal/HZgzhugQZkqUwBVeNyfz.jpg' },
  },
};

export const Banner50DataSource = {
  wrapper: { className: 'home-page-wrapper banner5' },
  page: { className: 'home-page banner5-page' },
  childWrapper: {
    className: 'banner5-title-wrapper',
    children: [
      { name: 'title', children: 'Trở Thành Giảng Viên', className: 'banner5-title' },
      { name: 'explain', className: 'banner5-explain', children: 'Chia sẻ kiến thức, tạo thu nhập thụ động' },
      { name: 'content', className: 'banner5-content', children: 'Tham gia cộng đồng 200+ giảng viên của Edu 5s. Tạo khóa học, tiếp cận 10.000+ học viên và kiếm thu nhập từ đam mê của bạn.' },
      { name: 'button', className: 'banner5-button-wrapper', children: { href: '/become-instructor', className: 'banner5-button', type: 'primary', children: 'Đăng Ký Giảng Dạy' } },
    ],
  },
  image: { className: 'banner5-image', children: 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*-wAhRYnWQscAAAAAAAAAAABkARQnAQ' },
};

export const Banner40DataSource = {
  wrapper: { className: 'home-page-wrapper banner4' },
  page: { className: 'home-page banner4-page' },
  childWrapper: {
    className: 'banner4-title-wrapper',
    children: [
      { name: 'title', children: 'Edu 5s For Business', className: 'banner4-title' },
      { name: 'content', className: 'banner4-content', children: 'Giải pháp đào tạo nội bộ doanh nghiệp tùy chỉnh – Nâng cao năng lực đội ngũ, tăng hiệu suất công việc' },
      { name: 'button', children: { href: '/enterprise', type: 'primary', children: 'Tìm Hiểu Thêm' } },
    ],
  },
  image: { className: 'banner4-image', children: 'https://gw.alipayobjects.com/mdn/rms/afts/img/A*k3InRLiZDk4AAAAAAAAAAABjARQnAQ' },
};

export const Content00DataSource = {
  wrapper: { className: 'home-page-wrapper content0-wrapper' },
  page: { className: 'home-page content0' },
  OverPack: { playScale: 0.3, className: '' },
  titleWrapper: { className: 'title-wrapper', children: [{ name: 'title', children: 'Vì Sao Edu 5s Khác Biệt?' }] },
  childWrapper: {
    className: 'content0-block-wrapper',
    children: [
      { name: 'block0', className: 'content0-block', md: 8, xs: 24, children: { className: 'content0-block-item', href: '/courses', children: [{ name: 'image', className: 'content0-block-icon', children: 'https://zos.alipayobjects.com/rmsportal/WBnVOjtIlGWbzyQivuyq.png' }, { name: 'title', className: 'content0-block-title', children: 'Học Theo Nhu Cầu' }, { name: 'content', children: 'Lựa chọn khóa học phù hợp, học theo tốc độ và lịch trình của riêng bạn' }] } },
      { name: 'block1', className: 'content0-block', md: 8, xs: 24, children: { className: 'content0-block-item', href: '/user/instructors', children: [{ name: 'image', className: 'content0-block-icon', children: 'https://zos.alipayobjects.com/rmsportal/YPMsLQuCEXtuEkmXTTdk.png' }, { name: 'title', className: 'content0-block-title', children: 'Giảng Viên Thực Chiến' }, { name: 'content', children: 'Học từ những người đã làm và đang làm trong ngành – không phải lý thuyết suông' }] } },
      { name: 'block2', className: 'content0-block', md: 8, xs: 24, children: { className: 'content0-block-item', href: '/auth/register', children: [{ name: 'image', className: 'content0-block-icon', children: 'https://zos.alipayobjects.com/rmsportal/EkXWVvAaFJKCzhMmQYiX.png' }, { name: 'title', className: 'content0-block-title', children: 'Cam Kết Đầu Ra' }, { name: 'content', children: 'Không hài lòng trong 30 ngày đầu? Chúng tôi hoàn tiền 100%, không điều kiện' }] } },
    ],
  },
};

export const Content10DataSource = {
  wrapper: { className: 'home-page-wrapper content1-wrapper' },
  OverPack: { className: 'home-page content1', playScale: 0.3 },
  imgWrapper: { className: 'content1-img', md: 10, xs: 24 },
  img: { children: 'https://zos.alipayobjects.com/rmsportal/nLzbeGQLPyBJoli.png' },
  textWrapper: { className: 'content1-text', md: 14, xs: 24 },
  title: { className: 'content1-title', children: 'Lộ Trình Học Tập Cá Nhân Hóa' },
  content: { className: 'content1-content', children: 'Hệ thống AI của Edu 5s phân tích mục tiêu, trình độ và thời gian học của bạn để tạo ra lộ trình học tập tối ưu. Không bỏ lỡ bất kỳ kiến thức quan trọng nào, không lãng phí thời gian vào những gì bạn đã biết.' },
};

export const Content30DataSource = {
  wrapper: { className: 'home-page-wrapper content3-wrapper' },
  page: { className: 'home-page content3' },
  OverPack: { playScale: 0.3 },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      { name: 'title', children: 'Công Nghệ Tiên Tiến', className: 'title-h1' },
      { name: 'content', className: 'title-content', children: 'Nền tảng được xây dựng trên hạ tầng hiện đại, bảo mật và ổn định' },
    ],
  },
  block: {
    className: 'content3-block-wrapper',
    children: [
      { name: 'block0', className: 'content3-block', md: 8, xs: 24, children: { icon: { className: 'content3-icon', children: 'https://zos.alipayobjects.com/rmsportal/ScHBSdwpTkAHZkJ.png' }, textWrapper: { className: 'content3-text' }, title: { className: 'content3-title', children: 'AI Học Tập Thích Nghi' }, content: { className: 'content3-content', children: 'Hệ thống thông minh điều chỉnh nội dung theo tốc độ và phong cách học của từng người.' } } },
      { name: 'block1', className: 'content3-block', md: 8, xs: 24, children: { icon: { className: 'content3-icon', children: 'https://zos.alipayobjects.com/rmsportal/NKBELAOuuKbofDD.png' }, textWrapper: { className: 'content3-text' }, title: { className: 'content3-title', children: 'Bảo Mật Tuyệt Đối' }, content: { className: 'content3-content', children: 'Mã hóa SSL 256-bit, bảo vệ dữ liệu học viên theo tiêu chuẩn quốc tế.' } } },
      { name: 'block2', className: 'content3-block', md: 8, xs: 24, children: { icon: { className: 'content3-icon', children: 'https://zos.alipayobjects.com/rmsportal/xMSBjgxBhKfyMWX.png' }, textWrapper: { className: 'content3-text' }, title: { className: 'content3-title', children: 'Uptime 99.9%' }, content: { className: 'content3-content', children: 'Hạ tầng đám mây đảm bảo học viên có thể truy cập mọi lúc, không gián đoạn.' } } },
      { name: 'block3', className: 'content3-block', md: 8, xs: 24, children: { icon: { className: 'content3-icon', children: 'https://zos.alipayobjects.com/rmsportal/MNdlBNhmDBLuzqp.png' }, textWrapper: { className: 'content3-text' }, title: { className: 'content3-title', children: 'Video Streaming' }, content: { className: 'content3-content', children: 'CDN toàn cầu đảm bảo video phát mượt mà từ bất kỳ đâu tại Việt Nam.' } } },
      { name: 'block4', className: 'content3-block', md: 8, xs: 24, children: { icon: { className: 'content3-icon', children: 'https://zos.alipayobjects.com/rmsportal/UsUmoBRyLvkIQeO.png' }, textWrapper: { className: 'content3-text' }, title: { className: 'content3-title', children: 'Thanh Toán Đa Dạng' }, content: { className: 'content3-content', children: 'Hỗ trợ VNPay, MoMo, thẻ ngân hàng, chuyển khoản và nhiều hình thức khác.' } } },
      { name: 'block5', className: 'content3-block', md: 8, xs: 24, children: { icon: { className: 'content3-icon', children: 'https://zos.alipayobjects.com/rmsportal/ipwaQLBLflRfUrg.png' }, textWrapper: { className: 'content3-text' }, title: { className: 'content3-title', children: 'API Tích Hợp' }, content: { className: 'content3-content', children: 'Dễ dàng tích hợp với hệ thống HR và LMS của doanh nghiệp.' } } },
    ],
  },
};

export const Feature10DataSource = {
  wrapper: { className: 'home-page-wrapper content1-wrapper' },
  OverPack: { className: 'home-page content1', playScale: 0.3 },
  imgWrapper: { className: 'content1-img', md: 10, xs: 24 },
  img: { children: 'https://zos.alipayobjects.com/rmsportal/nLzbeGQLPyBJoli.png' },
  textWrapper: { className: 'content1-text', md: 14, xs: 24 },
  title: { className: 'content1-title', children: 'Chứng Chỉ Được Công Nhận' },
  content: { className: 'content1-content', children: 'Chứng chỉ hoàn thành của Edu 5s được hơn 500 doanh nghiệp hàng đầu Việt Nam công nhận, bao gồm FPT, Vingroup, Shopee, Lazada và nhiều công ty lớn khác. Tăng cơ hội tuyển dụng và thăng tiến với chứng chỉ uy tín.' },
};

export const Feature20DataSource = {
  wrapper: { className: 'home-page-wrapper content2-wrapper' },
  OverPack: { className: 'home-page content2', playScale: 0.3 },
  imgWrapper: { className: 'content2-img', md: 10, xs: 24 },
  img: { children: 'https://zos.alipayobjects.com/rmsportal/tvQTfCupGUFKSfQ.png' },
  textWrapper: { className: 'content2-text', md: 14, xs: 24 },
  title: { className: 'content2-title', children: 'Cộng Đồng Học Viên 10.000+' },
  content: { className: 'content2-content', children: 'Tham gia cộng đồng học viên sôi động của Edu 5s. Kết nối với bạn học, trao đổi kinh nghiệm, cùng nhau giải quyết bài tập khó. Mạng lưới alumni Edu 5s đang hoạt động tích cực tại hơn 20 tỉnh thành Việt Nam.' },
};

export const Footer10DataSource = {
  wrapper: { className: 'home-page-wrapper footer1-wrapper' },
  OverPack: { className: 'footer1', playScale: 0.2 },
  block: {
    className: 'home-page', gutter: 0,
    children: [
      { name: 'block0', xs: 24, md: 6, className: 'block', title: { className: 'logo', children: '/Edu-5s.jpg' }, childWrapper: { className: 'slogan', children: [{ name: 'content0', children: 'Edu 5s – Học mọi lúc, mọi nơi. Nền tảng học trực tuyến hàng đầu Việt Nam.' }] } },
      { name: 'block1', xs: 24, md: 6, className: 'block', title: { children: 'Khóa Học' }, childWrapper: { children: [{ name: 'link0', href: '/courses?category=tech', children: 'Lập Trình & Công Nghệ' }, { name: 'link1', href: '/courses?category=business', children: 'Kinh Doanh & Marketing' }, { name: 'link2', href: '/courses?category=design', children: 'Thiết Kế Sáng Tạo' }, { name: 'link3', href: '/courses?category=language', children: 'Ngoại Ngữ' }] } },
      { name: 'block2', xs: 24, md: 6, className: 'block', title: { children: 'Về Chúng Tôi' }, childWrapper: { children: [{ href: '/about', name: 'link0', children: 'Giới thiệu' }, { href: '/become-instructor', name: 'link1', children: 'Trở thành giảng viên' }, { href: '/enterprise', name: 'link2', children: 'Giải pháp doanh nghiệp' }, { href: '/blog', name: 'link3', children: 'Blog' }] } },
      { name: 'block3', xs: 24, md: 6, className: 'block', title: { children: 'Hỗ Trợ' }, childWrapper: { children: [{ href: '/faq', name: 'link0', children: 'Câu hỏi thường gặp' }, { href: '/contact', name: 'link1', children: 'Liên hệ hỗ trợ' }, { href: '/privacy', name: 'link2', children: 'Chính sách bảo mật' }, { href: '/terms', name: 'link3', children: 'Điều khoản sử dụng' }] } },
    ],
  },
  copyrightWrapper: { className: 'copyright-wrapper' },
  copyrightPage: { className: 'home-page' },
  copyright: {
    className: 'copyright',
    children: (<span>©2024 by <a href="/">Edu 5s</a> – Nền tảng học trực tuyến hàng đầu Việt Nam. All Rights Reserved.</span>),
  },
};

export const Footer20DataSource = {
  wrapper: { className: 'home-page-wrapper footer2-wrapper' },
  OverPack: { className: 'home-page footer2', playScale: 0.05 },
  copyright: {
    className: 'copyright',
    children: [
      { name: 'image', children: '/Edu-5s.jpg', className: 'copyright-logo' },
      { name: 'group', children: 'EDU 5S', className: 'copyright-group' },
      { name: 'image2', children: 'https://gw.alipayobjects.com/zos/rmsportal/fgGmQUfiUfSBfvsQpfOj.svg', className: 'copyright-line' },
      { name: 'copyright', children: 'Copyright © 2024 Edu 5s – Học mọi lúc, mọi nơi.', className: 'copyright-text' },
    ],
  },
  links: {
    className: 'links',
    children: [
      { name: 'facebook', href: 'https://facebook.com/edu5s', className: 'links-weibo', children: 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjZweCIgaGVpZ2h0PSIyMXB4IiB2aWV3Qm94PSIwIDAgMjYgMjEiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+PHRpdGxlPkZhY2Vib29rPC90aXRsZT48ZyBmaWxsPSIjRkZGRkZGIiBvcGFjaXR5PSIwLjQiPjxwYXRoIGQ9Ik0xNS42IDJoLTMuNGMtMy4zIDAtNS40IDEuOS01LjQgNXYyLjVINGwuMSA0LjFoMi43VjIyaDQuMlYxMy42aDMuMWwuNS00LjFoLTMuNlY3LjRjMC0xLjEuNy0xLjkgMS44LTEuOUgxNlYyeiIvPjwvZz48L3N2Zz4=' },
      { name: 'youtube', href: 'https://youtube.com/edu5s', className: 'links-zhihu', children: 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjFweCIgaGVpZ2h0PSIyMXB4IiB2aWV3Qm94PSIwIDAgMjEgMjEiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+PHRpdGxlPllvdVR1YmU8L3RpdGxlPjxnIGZpbGw9IiNGRkZGRkYiIG9wYWNpdHk9IjAuNCI+PHBhdGggZD0iTTEwLjUgMEMxNi4zIDAgMjEgNC43IDIxIDEwLjVTMTYuMyAyMSAxMC41IDIxIDAgMTYuMyAwIDEwLjUgNC43IDAgMTAuNSAwek04LjUgNy41bDYgM0w4LjUgMTR6Ii8+PC9nPjwvc3ZnPg==' },
    ],
  },
};
