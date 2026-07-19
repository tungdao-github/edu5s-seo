/* eslint no-undef: 0 */
/* eslint arrow-parens: 0 */
'use client';
import './findDOMNodePolyfill';
import React from 'react';

import Banner5 from './Banner5';
import Banner3 from './Banner3';
import Pricing0 from './Pricing0';
import Pricing1 from './Pricing1';
import Teams0 from './Teams0';
import Teams4 from './Teams4';
import Teams3 from './Teams3';
import Teams2 from './Teams2';
import Teams1 from './Teams1';
import Pricing2 from './Pricing2';
import Feature8 from './Feature8';
import Feature5 from './Feature5';
import Feature4 from './Feature4';
import Feature3 from './Feature3';
import Content11 from './Content11';
import Content13 from './Content13';
import Content12 from './Content12';
import Feature7 from './Feature7';
import Feature0 from './Feature0';
import Feature6 from './Feature6';
import Contact0 from './Contact0';
import Content9 from './Content9';
import Content5 from './Content5';
import Content4 from './Content4';
import Banner4 from './Banner4';
import Content0 from './Content0';
import Content1 from './Content1';
import Content3 from './Content3';
import Feature1 from './Feature1';
import Feature2 from './Feature2';

import {
  Nav00DataSource,
  Banner51DataSource,
  Banner30DataSource,
  Pricing00DataSource,
  Pricing10DataSource,
  Teams00DataSource,
  Teams40DataSource,
  Teams30DataSource,
  Teams20DataSource,
  Teams10DataSource,
  Pricing20DataSource,
  Feature80DataSource,
  Feature50DataSource,
  Feature40DataSource,
  Feature30DataSource,
  Content130DataSource,
  Content120DataSource,
  Feature70DataSource,
  Feature00DataSource,
  Feature60DataSource,
  Contact00DataSource,
  Content90DataSource,
  Content50DataSource,
  Content40DataSource,
  Banner50DataSource,
  Banner40DataSource,
  Content00DataSource,
  Content10DataSource,
  Content30DataSource,
  Feature10DataSource,
  Feature20DataSource,
  Footer10DataSource,
  Footer20DataSource,
  Content110DataSource,
} from './data.source';
// import './less/antMotionStyle.less';
import './less/antMotionStyle.css';
let isMobile;
const { location = {} } = typeof window !== 'undefined' ? window : {};

export default class Home extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isMobile,
    };
  }

  componentDidMount() {
    const checkMobile = () => this.setState({ isMobile: window.innerWidth < 768 });
    checkMobile();
    window.addEventListener('resize', checkMobile);
  }

  buildContent5DataSource(courses) {
    if (!courses?.length) return Content50DataSource;
    return {
      ...Content50DataSource,
      block: {
        ...Content50DataSource.block,
        children: courses.map((c, i) => ({
          name: `block${i}`,
          className: 'block',
          md: 6, xs: 24,
          children: {
            wrapper: { className: 'content5-block-content' },
            img: { children: c.thumbnailUrl || 'https://t.alipayobjects.com/images/rmsweb/T11aVgXc4eXXXXXXXX.svg' },
            content: { children: c.title },
          },
        })),
      },
    };
  }

  buildFeature6DataSource(stats) {
    const c = Feature60DataSource.Carousel;
    return {
      ...Feature60DataSource,
      Carousel: {
        ...c,
        children: [
          {
            ...c.children[0],
            children: [
              { ...c.children[0].children[0], number: { ...c.children[0].children[0].number, children: String(stats.enrollmentCount || 10) } },
              { ...c.children[0].children[1], number: { ...c.children[0].children[1].number, children: String(stats.courseCount || 500) } },
              { ...c.children[0].children[2], number: { ...c.children[0].children[2].number, children: String(stats.instructorCount || 200) } },
            ],
          },
          c.children[1],
        ],
      },
    };
  }

  buildTeams4DataSource(instructors) {
    if (!instructors?.length) return Teams40DataSource;
    return {
      ...Teams40DataSource,
      block: {
        ...Teams40DataSource.block,
        children: instructors.slice(0, 8).map((u, i) => ({
          name: `block${i}`,
          md: 6, xs: 24,
          className: 'content8-block-wrapper',
          children: {
            className: 'content8-block',
            img: { className: 'content8-img', children: u.avatarUrl || 'https://gw.alipayobjects.com/zos/rmsportal/JahzbVrdHdJlkJjkNsBJ.png' },
            title: { className: 'content8-title', children: u.fullName },
            content: { className: 'content8-content', children: 'Giảng viên Edu 5s' },
          },
        })),
      },
    };
  }

  buildTeams0DataSource(reviews) {
    if (!reviews?.length) return Teams00DataSource;
    return {
      ...Teams00DataSource,
      BannerAnim: {
        ...Teams00DataSource.BannerAnim,
        children: reviews.map((r, i) => ({
          name: `elem${i}`,
          className: 'teams0-banner-user-elem',
          titleWrapper: {
            className: 'teams0-content-wrapper',
            children: [
              { name: 'image', children: r.avatarUrl || 'https://gw.alipayobjects.com/mdn/rms_ae7ad9/afts/img/A*njqxS5Ky7CQAAAAAAAAAAABjARQnAQ', className: 'teams0-image' },
              { name: 'content', children: `"${r.comment}"`, className: 'teams0-content' },
              { name: 'title', children: r.userName, className: 'teams0-h1' },
              { name: 'content2', children: '⭐'.repeat(r.rating), className: 'teams0-content' },
            ],
          },
        })),
      },
    };
  }


  // render() {
  //   const children = [
  //     // <Nav0
  //     //   id="Nav0_0"
  //     //   key="Nav0_0"
  //     //   dataSource={Nav00DataSource}
  //     //   isMobile={this.state.isMobile}
  //     // />,
  //     <Banner5
  //       id="Banner5_1"
  //       key="Banner5_1"
  //       dataSource={Banner51DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Banner3
  //       id="Banner3_0"
  //       key="Banner3_0"
  //       dataSource={Banner30DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Pricing0
  //       id="Pricing0_0"
  //       key="Pricing0_0"
  //       dataSource={Pricing00DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Pricing1
  //       id="Pricing1_0"
  //       key="Pricing1_0"
  //       dataSource={Pricing10DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Pricing2
  //       id="Pricing2_0"
  //       key="Pricing2_0"
  //       dataSource={Pricing20DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Feature8
  //       id="Feature8_0"
  //       key="Feature8_0"
  //       dataSource={Feature80DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Feature5
  //       id="Feature5_0"
  //       key="Feature5_0"
  //       dataSource={Feature50DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Feature4
  //       id="Feature4_0"
  //       key="Feature4_0"
  //       dataSource={Feature40DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Feature3
  //       id="Feature3_0"
  //       key="Feature3_0"
  //       dataSource={Feature30DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Content13
  //       id="Content11_0"
  //       key="Content11_0"
  //       dataSource={Content110DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Content12
  //       id="Content12_0"
  //       key="Content12_0"
  //       dataSource={Content120DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Content11
  //       id="Content11_0"
  //       key="Content11_0"
  //       dataSource={Content110DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Feature7
  //       id="Feature7_0"
  //       key="Feature7_0"
  //       dataSource={Feature70DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Feature0
  //       id="Feature0_0"
  //       key="Feature0_0"
  //       dataSource={Feature00DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Feature6
  //       id="Feature6_0"
  //       key="Feature6_0"
  //       dataSource={Feature60DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Contact0
  //       id="Contact0_0"
  //       key="Contact0_0"
  //       dataSource={Contact00DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Content9
  //       id="Content9_0"
  //       key="Content9_0"
  //       dataSource={Content90DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Content5
  //       id="Content5_0"
  //       key="Content5_0"
  //       dataSource={Content50DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Content4
  //       id="Content4_0"
  //       key="Content4_0"
  //       dataSource={Content40DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Banner5
  //       id="Banner5_0"
  //       key="Banner5_0"
  //       dataSource={Banner50DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Banner4
  //       id="Banner4_0"
  //       key="Banner4_0"
  //       dataSource={Banner40DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Content0
  //       id="Content0_0"
  //       key="Content0_0"
  //       dataSource={Content00DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Content1
  //       id="Content1_0"
  //       key="Content1_0"
  //       dataSource={Content10DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Content3
  //       id="Content3_0"
  //       key="Content3_0"
  //       dataSource={Content30DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Feature1
  //       id="Feature1_0"
  //       key="Feature1_0"
  //       dataSource={Feature10DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Feature2
  //       id="Feature2_0"
  //       key="Feature2_0"
  //       dataSource={Feature20DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Teams0
  //       id="Teams0_0"
  //       key="Teams0_0"
  //       dataSource={Teams00DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Teams4
  //       id="Teams4_0"
  //       key="Teams4_0"
  //       dataSource={Teams40DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Teams3
  //       id="Teams3_0"
  //       key="Teams3_0"
  //       dataSource={Teams30DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Teams2
  //       id="Teams2_0"
  //       key="Teams2_0"
  //       dataSource={Teams20DataSource}
  //       isMobile={this.state.isMobile}
  //     />,
  //     <Teams1
  //       id="Teams1_0"
  //       key="Teams1_0"
  //       dataSource={Teams10DataSource}
  //       isMobile={this.state.isMobile}
  //     />
  //   ];
  //   return (
  //     <div
  //       className="templates-wrapper"
  //       ref={(d) => {
  //         this.dom = d;
  //       }}
  //     >
  //       {/* 如果不是 dva 2.0 替换成 {children} start */}
  //       {children}
  //       {/* 如果不是 dva 2.0 替换成 {children} end */}
  //     </div>
  //   );
  // }
  render() {
    const { dynamicData = {} } = this.props;
    const { courses = [], instructors = [], reviews = [], stats = {} } = dynamicData;
    const { isMobile } = this.state;

    const content5DS = this.buildContent5DataSource(courses);
    const feature6DS = this.buildFeature6DataSource(stats);
    const teams4DS = this.buildTeams4DataSource(instructors);
    const teams0DS = this.buildTeams0DataSource(reviews);

    const children = [
      <Banner5 id="Banner5_1" key="Banner5_1" dataSource={Banner51DataSource} isMobile={isMobile} />,
      <Banner3 id="Banner3_0" key="Banner3_0" dataSource={Banner30DataSource} isMobile={isMobile} />,
      <Pricing0 id="Pricing0_0" key="Pricing0_0" dataSource={Pricing00DataSource} isMobile={isMobile} />,
      <Pricing1 id="Pricing1_0" key="Pricing1_0" dataSource={Pricing10DataSource} isMobile={isMobile} />,
      <Pricing2 id="Pricing2_0" key="Pricing2_0" dataSource={Pricing20DataSource} isMobile={isMobile} />,
      <Feature8 id="Feature8_0" key="Feature8_0" dataSource={Feature80DataSource} isMobile={isMobile} />,
      <Feature5 id="Feature5_0" key="Feature5_0" dataSource={Feature50DataSource} isMobile={isMobile} />,
      <Feature4 id="Feature4_0" key="Feature4_0" dataSource={Feature40DataSource} isMobile={isMobile} />,
      <Feature3 id="Feature3_0" key="Feature3_0" dataSource={Feature30DataSource} isMobile={isMobile} />,
      <Content13 id="Content13_0" key="Content13_0" dataSource={Content130DataSource} isMobile={isMobile} />,
      <Content12 id="Content12_0" key="Content12_0" dataSource={Content120DataSource} isMobile={isMobile} />,
      <Content11 id="Content11_0" key="Content11_0" dataSource={Content110DataSource} isMobile={isMobile} />,
      <Feature7 id="Feature7_0" key="Feature7_0" dataSource={Feature70DataSource} isMobile={isMobile} />,
      <Feature0 id="Feature0_0" key="Feature0_0" dataSource={Feature00DataSource} isMobile={isMobile} />,
      <Feature6 id="Feature6_0" key="Feature6_0" dataSource={feature6DS} isMobile={isMobile} />,
      <Contact0 id="Contact0_0" key="Contact0_0" dataSource={Contact00DataSource} isMobile={isMobile} />,
      <Content9 id="Content9_0" key="Content9_0" dataSource={Content90DataSource} isMobile={isMobile} />,
      <Content5 id="Content5_0" key="Content5_0" dataSource={content5DS} isMobile={isMobile} />,
      <Content4 id="Content4_0" key="Content4_0" dataSource={Content40DataSource} isMobile={isMobile} />,
      <Banner5 id="Banner5_0" key="Banner5_0" dataSource={Banner50DataSource} isMobile={isMobile} />,
      <Banner4 id="Banner4_0" key="Banner4_0" dataSource={Banner40DataSource} isMobile={isMobile} />,
      <Content0 id="Content0_0" key="Content0_0" dataSource={Content00DataSource} isMobile={isMobile} />,
      <Content1 id="Content1_0" key="Content1_0" dataSource={Content10DataSource} isMobile={isMobile} />,
      <Content3 id="Content3_0" key="Content3_0" dataSource={Content30DataSource} isMobile={isMobile} />,
      <Feature1 id="Feature1_0" key="Feature1_0" dataSource={Feature10DataSource} isMobile={isMobile} />,
      <Feature2 id="Feature2_0" key="Feature2_0" dataSource={Feature20DataSource} isMobile={isMobile} />,
      <Teams0 id="Teams0_0" key="Teams0_0" dataSource={teams0DS} isMobile={isMobile} />,
      <Teams4 id="Teams4_0" key="Teams4_0" dataSource={teams4DS} isMobile={isMobile} />,
      <Teams3 id="Teams3_0" key="Teams3_0" dataSource={Teams30DataSource} isMobile={isMobile} />,
      <Teams2 id="Teams2_0" key="Teams2_0" dataSource={Teams20DataSource} isMobile={isMobile} />,
      <Teams1 id="Teams1_0" key="Teams1_0" dataSource={Teams10DataSource} isMobile={isMobile} />,
    ];

    return (
      <div className="templates-wrapper" ref={(d) => { this.dom = d; }}>
        {children}
      </div>
    );
  }
}
