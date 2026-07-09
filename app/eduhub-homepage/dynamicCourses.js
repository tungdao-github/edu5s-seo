// src/dynamicCourses.js
// Chuyển dữ liệu khóa học thật (GET /api/courses) thành đúng "dataSource"
// mà component Teams1.jsx (gốc, không sửa code) đang mong đợi -
// tức là { wrapper, page, titleWrapper, block:{ children:[...] } }
// mỗi children[i].titleWrapper.children là mảng { name, className, children }.

function formatVND(n) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(n || 0);
}

// Chuyển 1 course (theo response của GET /api/courses) -> 1 "block" của Teams1
function courseToBlock(course, index) {
  const title = course.title || course.name || 'Khóa học';
  const thumb =
    course.thumbnailUrl ||
    course.imageUrl ||
    course.thumbnail ||
    'https://gw.alipayobjects.com/zos/rmsportal/nLzbeGQLPyBJoli.png';
  const price = course.price ?? 0;
  const category = course.category || course.categoryName || 'Khóa học';
  const description =
    course.shortDescription || course.description || 'Đang cập nhật mô tả khóa học.';
  const id = course.id ?? course.courseId ?? index;

  return {
    name: `block${index}`,
    className: 'block',
    md: 8,
    xs: 24,
    // Lưu id khóa học lại để trang có thể điều hướng khi bấm vào card
    courseId: id,
    titleWrapper: {
      children: [
        { name: 'image', className: 'teams1-image', children: thumb },
        { name: 'title', className: 'teams1-title', children: title },
        {
          name: 'content',
          className: 'teams1-job',
          children: `${category} · ${price === 0 ? 'Miễn phí' : formatVND(price)}`,
        },
        {
          name: 'content1',
          className: 'teams1-content',
          children: description,
        },
      ],
    },
  };
}

// courses: mảng trả về từ api.getCourses()
export function buildCoursesDataSource(courses = []) {
  return {
    wrapper: { className: 'home-page-wrapper teams1-wrapper' },
    page: { className: 'home-page teams1' },
    OverPack: { playScale: 0.3, className: '' },
    titleWrapper: {
      className: 'title-wrapper',
      children: [{ name: 'title', children: 'Khóa học nổi bật' }],
    },
    block: {
      className: 'block-wrapper',
      children: courses.length
        ? courses.slice(0, 9).map(courseToBlock)
        : [
            courseToBlock(
              {
                title: 'Chưa có khóa học',
                description: 'Hãy thêm khóa học từ trang quản trị để hiển thị tại đây.',
                price: 0,
              },
              0
            ),
          ],
    },
  };
}
