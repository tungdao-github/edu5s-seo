"use client";

import { useEffect, useState } from "react";
import { useCountAnimation } from "@/app/hooks/useGsapAnimation";
// import { apiCourseCount } from "@/services/course";
// import { apiEnrollmentCount } from "@/services/enrollment";
// import { apiUserCount } from "@/services/user";
import { BookOutlined, TeamOutlined, TrophyOutlined, StarOutlined } from "@ant-design/icons";
import { apiCourseCount } from "@/app/services/course";
import { apiEnrollmentCount } from "@/app/services/enrollment";
import { apiUserCount } from "@/app/services/user";
// import { apiCourseCount } from "@/test/services/course";
// import { apiEnrollmentCount } from "@/test/services/enrollment";
// import { apiUserCount } from "@/test/services/user";

const Statistics = () => {
  const [courseCount, setCourseCount] = useState(0);
  const [enrollmentCount, setEnrollmentCount] = useState(0);
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    apiCourseCount().then((r) => setCourseCount(r.data?.data || 0)).catch(() => {});
    apiEnrollmentCount().then((r) => setEnrollmentCount(r.data?.data || 0)).catch(() => {});
    apiUserCount().then((r) => setUserCount(r.data?.data || 0)).catch(() => {});
  }, []);

  const coursesRef = useCountAnimation(courseCount + 120, 2);
  const enrollmentRef = useCountAnimation(enrollmentCount + 3500, 2);
  const usersRef = useCountAnimation(userCount + 5000, 2);
  const ratingRef = useCountAnimation(98, 2);

  const stats = [
    { ref: coursesRef, suffix: "+", label: "Khóa học", icon: <BookOutlined /> },
    { ref: enrollmentRef, suffix: "+", label: "Lượt đăng ký", icon: <TrophyOutlined /> },
    { ref: usersRef, suffix: "+", label: "Học viên", icon: <TeamOutlined /> },
    { ref: ratingRef, suffix: "%", label: "Hài lòng", icon: <StarOutlined /> },
  ];

  return (
    <div
      className="py-12 mb-4 md:mb-8"
      style={{ backgroundImage: 'url("/map.png")', backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <div className="text-3xl text-indigo-500 mb-2">{stat.icon}</div>
              <div className="flex items-end justify-center gap-0.5">
                <h2
                  ref={stat.ref}
                  className="text-3xl xl:text-4xl font-bold text-indigo-600 drop-shadow"
                >
                  0
                </h2>
                <span className="text-2xl font-bold text-indigo-600 mb-0.5">{stat.suffix}</span>
              </div>
              <p className="text-sm md:text-base font-medium text-gray-700 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Statistics;
