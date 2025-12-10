import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CourseCard.css';

const CourseCard = ({ course }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/courses/${course.id}`);
  };

  const renderRating = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span 
          key={i} 
          className={`star ${i <= rating ? 'filled' : ''}`}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="course-card" onClick={handleClick}>
      <div className="course-image">
        {course.thumbnail ? (
          <img src={course.thumbnail} alt={course.title} />
        ) : (
          <div className="placeholder-image">
            <span>📚</span>
          </div>
        )}
      </div>
      <div className="course-content">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-instructor">by {course.instructor || 'Unknown Instructor'}</p>
        <div className="course-meta">
          <span className="course-duration">{course.duration || 'N/A'} hours</span>
          <span className="course-students">👥 {course.students || 0} students</span>
        </div>
        <div className="course-rating">
          {renderRating(course.rating || 0)}
          <span className="rating-value">({course.rating || 0})</span>
        </div>
        <div className="course-price">
          {course.discountPrice ? (
            <>
              <span className="discount-price">${course.discountPrice}</span>
              <span className="original-price">${course.price}</span>
            </>
          ) : (
            <span className="price">${course.price || 'Free'}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;