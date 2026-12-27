import { Component } from 'react'

/** Catches render errors so a broken component never leaves a blank page. */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Unhandled UI error', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="crash-screen">
          <h1>Something broke on this page</h1>
          <p>{this.state.error.message}</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Reload the app
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
