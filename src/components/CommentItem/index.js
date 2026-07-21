// Write your code here
import './index.css'
import {formatDistanceToNow} from 'date-fns'

const CommentItem = props => {
  const {commentItem, onClickedLike, onClickedDelete} = props
  const {id, name, comment, isLiked, date, initialClassName} = commentItem

  const onClickLike = () => {
    onClickedLike(id)
  }

  const onClickDelete = () => {
    onClickedDelete(id)
  }

  const likeImgUrl = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'

  return (
    <li className="comment-container">
      <div className="profile-name-comment-time-container">
        <div className={`${initialClassName} profile-letter`}>{name[0]}</div>
        <div className="name-comment-time-container">
          <div className="name-time-container">
            <p className="name">{name}</p>
            <p className="time">
              {formatDistanceToNow(new Date(date), {addSuffix: true})}
            </p>
          </div>
          <p className="comment">{comment}</p>
        </div>
      </div>
      <div className="like-delete-container">
        <div className="like-container">
          <button type="button" className="like-btn" onClick={onClickLike}>
            <img src={likeImgUrl} className="like-img" alt="like" />
          </button>
          <p className="like">Like</p>
        </div>
        <button
          type="button"
          className="btn-container"
          onClick={onClickDelete}
          data-testid="delete"
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt="delete"
            className="delete-icon"
          />
        </button>
      </div>
      <hr className="horizontal-line" />
    </li>
  )
}

export default CommentItem
