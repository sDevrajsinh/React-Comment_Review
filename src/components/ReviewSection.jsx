import React, { useState, useEffect } from "react";
import { Star, User, Clock, MessageSquare, Send, Award } from "lucide-react";

const getInitials = (name) => {
  return name
    .split(" ")
    .map((n) => n[0].toUpperCase())
    .join("");
};

const getTimeAgo = (timestamp) => {
  const diff = Math.floor((Date.now() - timestamp) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return new Date(timestamp).toLocaleDateString();
};

const getAverageRating = (reviews) => {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  return (sum / reviews.length).toFixed(1);
};

const getRatingDistribution = (reviews) => {
  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  reviews.forEach(review => {
    distribution[review.rating]++;
  });
  return distribution;
};

export default function ReviewSection() {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [sortBy, setSortBy] = useState("newest");

  // Initialize with sample reviews
  useEffect(() => {
    const sampleReviews = [
      {
        id: 1,
        name: "Sarah Johnson",
        comment: "Absolutely amazing experience! The quality exceeded my expectations and the service was top-notch. Highly recommend to anyone looking for excellence.",
        rating: 5,
        time: Date.now() - 86400000,
      },
      {
        id: 2,
        name: "Michael Chen",
        comment: "Great product with excellent build quality. Fast delivery and responsive customer support. Will definitely purchase again!",
        rating: 5,
        time: Date.now() - 172800000,
      },
      {
        id: 3,
        name: "Emma Davis",
        comment: "Good overall experience. The product works as described, though there's room for minor improvements.",
        rating: 4,
        time: Date.now() - 259200000,
      },
      {
        id: 4,
        name: "David Wilson",
        comment: "Solid choice! Met all my requirements and the price point is very reasonable. Customer service was helpful throughout.",
        rating: 4,
        time: Date.now() - 432000000,
      },
    ];
    setReviews(sampleReviews);
  }, []);

  const handleSubmit = () => {
    if (!name.trim() || !comment.trim() || rating === 0) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newReview = {
        id: Date.now(),
        name: name.trim(),
        comment: comment.trim(),
        rating,
        time: Date.now(),
      };

      setReviews([newReview, ...reviews]);
      setName("");
      setComment("");
      setRating(0);
      setHovered(0);
      setIsSubmitting(false);
    }, 500);
  };

  const sortedReviews = [...reviews].sort((a, b) => {
    switch (sortBy) {
      case "oldest":
        return a.time - b.time;
      case "highest":
        return b.rating - a.rating;
      case "lowest":
        return a.rating - b.rating;
      default:
        return b.time - a.time;
    }
  });

  const displayedReviews = showAllReviews ? sortedReviews : sortedReviews.slice(0, 3);
  const averageRating = getAverageRating(reviews);
  const ratingDistribution = getRatingDistribution(reviews);
  const isFormValid = name.trim() && comment.trim() && rating > 0;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
      color: '#f8fafc',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '60px'
        }}>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '16px'
          }}>
            Customer Reviews
          </h1>
          <p style={{
            fontSize: '1.2rem',
            color: '#94a3b8',
            margin: 0
          }}>
            Share your experience and read what others have to say
          </p>
        </div>

        {/* Statistics Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '30px',
          marginBottom: '50px'
        }}>
          
          {/* Overall Rating Card */}
          <div style={{
            background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
            border: '1px solid #475569',
            borderRadius: '20px',
            padding: '40px',
            textAlign: 'center',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.1)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.1)';
          }}>
            <div style={{ marginBottom: '20px' }}>
              <Award size={40} style={{ color: '#fbbf24', marginBottom: '12px' }} />
              <h3 style={{
                color: '#fbbf24',
                fontWeight: '700',
                margin: 0,
                fontSize: '1.5rem'
              }}>
                Overall Rating
              </h3>
            </div>
            <div style={{
              fontSize: '4rem',
              fontWeight: '800',
              color: '#fbbf24',
              textShadow: '0 4px 8px rgba(251, 191, 36, 0.3)',
              marginBottom: '16px'
            }}>
              {averageRating}
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '4px',
              marginBottom: '12px'
            }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={28}
                  style={{
                    color: star <= Math.round(averageRating) ? '#fbbf24' : '#64748b',
                    filter: star <= Math.round(averageRating) ? 'drop-shadow(0 2px 4px rgba(251, 191, 36, 0.4))' : 'none'
                  }}
                  fill={star <= Math.round(averageRating) ? "currentColor" : "none"}
                />
              ))}
            </div>
            <p style={{
              color: '#94a3b8',
              margin: 0,
              fontSize: '1rem'
            }}>
              Based on {reviews.length} reviews
            </p>
          </div>

          {/* Rating Distribution Card */}
          <div style={{
            background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
            border: '1px solid #475569',
            borderRadius: '20px',
            padding: '40px',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.1)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.1)';
          }}>
            <h3 style={{
              color: '#f8fafc',
              fontWeight: '700',
              marginBottom: '30px',
              fontSize: '1.5rem',
              display: 'flex',
              alignItems: 'center'
            }}>
              <MessageSquare size={28} style={{ color: '#fbbf24', marginRight: '12px' }} />
              Rating Distribution
            </h3>
            {[5, 4, 3, 2, 1].map((stars) => (
              <div key={stars} style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '16px'
              }}>
                <span style={{
                  minWidth: '24px',
                  fontWeight: '700',
                  color: '#fbbf24',
                  fontSize: '1.1rem'
                }}>
                  {stars}
                </span>
                <Star size={20} style={{ 
                  color: '#fbbf24',
                  margin: '0 12px'
                }} fill="currentColor" />
                <div style={{
                  flex: 1,
                  height: '12px',
                  backgroundColor: '#334155',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  marginRight: '16px',
                  position: 'relative'
                }}>
                  <div style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%)',
                    borderRadius: '6px',
                    width: reviews.length ? `${(ratingDistribution[stars] / reviews.length) * 100}%` : '0%',
                    transition: 'width 0.8s ease-out',
                    boxShadow: 'inset 0 1px 2px rgba(255, 255, 255, 0.1)'
                  }} />
                </div>
                <span style={{
                  minWidth: '30px',
                  textAlign: 'center',
                  color: '#cbd5e1',
                  fontWeight: '600'
                }}>
                  {ratingDistribution[stars]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Review Form */}
        <div style={{
          background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
          border: '1px solid #475569',
          borderRadius: '24px',
          marginBottom: '50px',
          overflow: 'hidden',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #475569 0%, #64748b 100%)',
            padding: '30px 40px',
            borderBottom: '1px solid #475569'
          }}>
            <h2 style={{
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              color: '#f8fafc',
              fontWeight: '700',
              fontSize: '2rem'
            }}>
              <MessageSquare size={32} style={{ color: '#fbbf24', marginRight: '16px' }} />
              Leave a Review
            </h2>
          </div>
          
          <div style={{ padding: '40px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '30px',
              marginBottom: '30px'
            }}>
              <div>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  fontWeight: '600',
                  color: '#f8fafc',
                  marginBottom: '12px',
                  fontSize: '1.1rem'
                }}>
                  <User size={22} style={{ color: '#fbbf24', marginRight: '8px' }} />
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isSubmitting}
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    backgroundColor: '#475569',
                    border: '2px solid #64748b',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#fbbf24';
                    e.target.style.boxShadow = '0 0 0 3px rgba(251, 191, 36, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#64748b';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
              
              <div>
                <label style={{
                  fontWeight: '600',
                  color: '#f8fafc',
                  marginBottom: '12px',
                  fontSize: '1.1rem',
                  display: 'block'
                }}>
                  Rating
                </label>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={36}
                        style={{
                          color: star <= (hovered || rating) ? '#fbbf24' : '#64748b',
                          cursor: 'pointer',
                          filter: star <= (hovered || rating) ? 'drop-shadow(0 2px 6px rgba(251, 191, 36, 0.5))' : 'none',
                          transition: 'all 0.2s ease'
                        }}
                        fill={star <= (hovered || rating) ? "currentColor" : "none"}
                        onMouseEnter={() => !isSubmitting && setHovered(star)}
                        onMouseLeave={() => !isSubmitting && setHovered(0)}
                        onClick={() => !isSubmitting && setRating(star)}
                        onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                      />
                    ))}
                  </div>
                  {rating > 0 && (
                    <span style={{
                      fontWeight: '700',
                      fontSize: '1.1rem',
                      color: rating === 5 ? '#10b981' : 
                             rating === 4 ? '#34d399' :
                             rating === 3 ? '#fbbf24' :
                             rating === 2 ? '#f59e0b' : '#ef4444'
                    }}>
                      {rating === 5 ? "Excellent!" : 
                       rating === 4 ? "Very Good" :
                       rating === 3 ? "Good" :
                       rating === 2 ? "Fair" : "Poor"}
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div style={{ marginBottom: '30px' }}>
              <label style={{
                fontWeight: '600',
                color: '#f8fafc',
                marginBottom: '12px',
                fontSize: '1.1rem',
                display: 'block'
              }}>
                Comment
              </label>
              <textarea
                placeholder="Share your experience..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                disabled={isSubmitting}
                maxLength={500}
                style={{
                  width: '100%',
                  height: '140px',
                  padding: '20px',
                  backgroundColor: '#475569',
                  border: '2px solid #64748b',
                  borderRadius: '12px',
                  color: '#f8fafc',
                  fontSize: '16px',
                  outline: 'none',
                  resize: 'vertical',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box',
                  fontFamily: 'inherit'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#fbbf24';
                  e.target.style.boxShadow = '0 0 0 3px rgba(251, 191, 36, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#64748b';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <div style={{
                textAlign: 'right',
                marginTop: '8px',
                fontSize: '14px',
                color: comment.length > 450 ? '#f59e0b' : comment.length >= 500 ? '#ef4444' : '#94a3b8'
              }}>
                {comment.length}/500 characters
              </div>
            </div>

            <button
              disabled={!isFormValid || isSubmitting}
              onClick={handleSubmit}
              style={{
                backgroundColor: isFormValid ? '#fbbf24' : '#64748b',
                color: isFormValid ? '#000' : '#f8fafc',
                border: 'none',
                borderRadius: '12px',
                padding: '16px 32px',
                fontSize: '18px',
                fontWeight: '700',
                cursor: isFormValid ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                opacity: isFormValid ? 1 : 0.6
              }}
              onMouseOver={(e) => {
                if (isFormValid && !isSubmitting) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(251, 191, 36, 0.4)';
                }
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              {isSubmitting ? (
                <>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    border: '2px solid transparent',
                    borderTop: '2px solid currentColor',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                    marginRight: '8px'
                  }} />
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={20} style={{ marginRight: '8px' }} />
                  Submit Review
                </>
              )}
            </button>
          </div>
        </div>

        {/* Reviews List */}
        <div style={{
          background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
          border: '1px solid #475569',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #475569 0%, #64748b 100%)',
            padding: '30px 40px',
            borderBottom: '1px solid #475569',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px'
          }}>
            <h2 style={{
              margin: 0,
              color: '#f8fafc',
              fontWeight: '700',
              fontSize: '2rem'
            }}>
              Reviews ({reviews.length})
            </h2>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <label style={{
                fontSize: '16px',
                color: '#cbd5e1',
                margin: 0
              }}>
                Sort by:
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  backgroundColor: '#475569',
                  border: '1px solid #64748b',
                  borderRadius: '8px',
                  color: '#f8fafc',
                  padding: '8px 12px',
                  fontSize: '14px',
                  outline: 'none',
                  minWidth: '150px'
                }}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Rating</option>
                <option value="lowest">Lowest Rating</option>
              </select>
            </div>
          </div>
          
          <div style={{ padding: '40px' }}>
            {reviews.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                color: '#94a3b8'
              }}>
                <MessageSquare size={64} style={{ opacity: 0.5, marginBottom: '20px' }} />
                <h3 style={{
                  fontSize: '1.5rem',
                  marginBottom: '8px',
                  color: '#cbd5e1'
                }}>
                  No reviews yet
                </h3>
                <p style={{ margin: 0, fontSize: '1.1rem' }}>
                  Be the first to leave a review!
                </p>
              </div>
            ) : (
              <>
                <div style={{
                  display: 'grid',
                  gap: '30px'
                }}>
                  {displayedReviews.map((review, index) => (
                    <div
                      key={review.id}
                      style={{
                        backgroundColor: 'rgba(71, 85, 105, 0.3)',
                        border: '1px solid rgba(100, 116, 139, 0.5)',
                        borderRadius: '16px',
                        padding: '30px',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(71, 85, 105, 0.5)';
                        e.currentTarget.style.borderColor = 'rgba(251, 191, 36, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(71, 85, 105, 0.3)';
                        e.currentTarget.style.borderColor = 'rgba(100, 116, 139, 0.5)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '20px'
                      }}>
                        <div style={{
                          width: '60px',
                          height: '60px',
                          borderRadius: '50%',
                          backgroundColor: `hsl(${(index * 137.5) % 360}, 70%, 70%)`,
                          color: '#000',
                          fontWeight: '700',
                          fontSize: '22px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
                        }}>
                          {getInitials(review.name)}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: '12px',
                            flexWrap: 'wrap',
                            gap: '12px'
                          }}>
                            <div>
                              <h4 style={{
                                color: '#f8fafc',
                                fontWeight: '600',
                                fontSize: '1.3rem',
                                margin: '0 0 8px 0'
                              }}>
                                {review.name}
                              </h4>
                              <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                              }}>
                                <div style={{ display: 'flex', gap: '2px' }}>
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                      key={star}
                                      size={20}
                                      style={{
                                        color: star <= review.rating ? '#fbbf24' : '#64748b'
                                      }}
                                      fill={star <= review.rating ? "currentColor" : "none"}
                                    />
                                  ))}
                                </div>
                                <span style={{
                                  fontSize: '14px',
                                  color: '#cbd5e1',
                                  fontWeight: '500'
                                }}>
                                  {review.rating}/5
                                </span>
                              </div>
                            </div>
                            <div style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              color: '#94a3b8',
                              fontSize: '14px'
                            }}>
                              <Clock size={16} />
                              {getTimeAgo(review.time)}
                            </div>
                          </div>
                          <p style={{
                            color: '#f8fafc',
                            lineHeight: '1.6',
                            fontSize: '16px',
                            margin: 0
                          }}>
                            {review.comment}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {reviews.length > 3 && (
                  <div style={{ textAlign: 'center', marginTop: '40px' }}>
                    <button
                      onClick={() => setShowAllReviews(!showAllReviews)}
                      style={{
                        backgroundColor: 'transparent',
                        border: '2px solid #fbbf24',
                        borderRadius: '12px',
                        color: '#fbbf24',
                        padding: '12px 32px',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.target.style.backgroundColor = '#fbbf24';
                        e.target.style.color = '#000';
                      }}
                      onMouseOut={(e) => {
                        e.target.style.backgroundColor = 'transparent';
                        e.target.style.color = '#fbbf24';
                      }}
                    >
                      {showAllReviews ? 'Show Less' : `View All ${reviews.length} Reviews`}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}