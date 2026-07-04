import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props){
    super(props);
    this.state = { hasError:false, message:'' };
  }
  static getDerivedStateFromError(error){
    return { hasError:true, message:error?.message || 'Something went wrong' };
  }
  componentDidCatch(error){
    console.error('React Error:', error);
  }
  clearAndReload = () => {
    localStorage.clear();
    window.location.href = '/';
  }
  render(){
    if(this.state.hasError){
      return <main className="page"><div className="card"><h1>App loading error</h1><p>{this.state.message}</p><button className="btn" onClick={this.clearAndReload}>Clear Storage & Reload</button></div></main>
    }
    return this.props.children;
  }
}
