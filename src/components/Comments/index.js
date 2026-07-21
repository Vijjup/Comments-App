import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

import CommentItem from '../CommentItem'

import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

// Write your code here
class Comments extends Component {
  state = {commentItem: [], name: '', comment: '', commentsCount: 0}

  onClickedLike = id => {
    this.setState(prevState => ({
      commentItem: prevState.commentItem.map(eachItem => {
        if (id === eachItem.id) {
          return {...eachItem, isLiked: !eachItem.isLiked}
        }
        return eachItem
      }),
    }))
  }

  onClickedDelete = id => {
    const {commentItem, commentsCount} = this.state

    const filteredComments = commentItem.filter(eachItem => eachItem.id !== id)

    this.setState({
      commentItem: filteredComments,
      commentsCount: commentsCount - 1,
    })
  }

  onAddComment = event => {
    event.preventDefault()
    const {name, comment} = this.state

    const initialBackgroundColorClassName = `initial-container ${
      initialContainerBackgroundClassNames[
        Math.ceil(
          Math.random() * initialContainerBackgroundClassNames.length - 1,
        )
      ]
    }`
    const newComment = {
      id: uuidv4(),
      name,
      comment,
      isLiked: false,
      date: new Date(),
      initialClassName: initialBackgroundColorClassName,
    }

    this.setState(prevState => ({
      commentItem: [...prevState.commentItem, newComment],
      name: '',
      comment: '',
      commentsCount: prevState.commentsCount + 1,
    }))
  }

  onChangeName = event => {
    this.setState({name: event.target.value})
  }

  onChangeComment = event => {
    this.setState({comment: event.target.value})
  }

  render() {
    const {commentItem, name, comment, commentsCount} = this.state
    return (
      <div className="bg-container">
        <h1 className="title">Comments</h1>
        <div className="form-img-container">
          <form
            className="form-elements-container"
            onSubmit={this.onAddComment}
          >
            <p className="sub-title">Say something about 4.0 Technologies</p>
            <input
              type="text"
              placeholder="Your Name"
              className="name-input-box"
              value={name}
              onChange={this.onChangeName}
            />
            <textarea
              rows="5"
              cols="30"
              placeholder="Your Comment"
              className="text-area-box"
              value={comment}
              onChange={this.onChangeComment}
            />
            <button type="submit" className="add-comment-btn">
              Add Comment
            </button>
          </form>
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
            alt="comments"
            className="comment-image"
          />
        </div>
        <hr className="horizontal-line" />
        <div className="comments-count-container">
          <p className="comment-count">{commentsCount}</p>
          <p className="comment-count-title">Comments</p>
        </div>
        <ul className="comments-item-container">
          {commentItem.map(eachItem => (
            <CommentItem
              commentItem={eachItem}
              key={eachItem.id}
              onClickedDelete={this.onClickedDelete}
              onClickedLike={this.onClickedLike}
            />
          ))}
        </ul>
      </div>
    )
  }
}

export default Comments
