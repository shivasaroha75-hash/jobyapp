import './index.css'
import {Component} from 'react'
import Cookies from 'js-cookie'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',

    errorMsg: '',
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  showSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 20})
    const {history} = this.props
    history.replace('/')
  }

  onClickLogin = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const res = await fetch('https://apis.ccbp.in/login', options)
    const data = await res.json()
    if (res.ok) {
      this.showSuccess(data.jwt_token)
    } else {
      this.failureData(data.error_msg)
    }
  }

  failureData = error => {
    this.setState({errorMsg: error})
  }

  render() {
    const {username, password, errorMsg} = this.state
    return (
      <div className="main-container">
        <div className="login-container">
          <img
            className="logo-img"
            alt="website logo"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png "
          />
          <form onSubmit={this.onClickLogin}>
            <label className="input-label" htmlFor="username">
              USERNAME
            </label>
            <div>
              <input
                type="text"
                id="username"
                className="input-filed"
                value={username}
                onChange={this.onChangeUsername}
                placeholder="Username"
              />
            </div>
            <label className="input-label" htmlFor="password">
              PASSWORD
            </label>
            <div>
              <input
                type="password"
                id="password"
                className="input-filed"
                value={password}
                onChange={this.onChangePassword}
                placeholder="Password"
              />
            </div>
            {errorMsg && <p>{errorMsg}</p>}
            <div>
              <button className="login-btn" type="submit">
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }
}
export default LoginForm
