import React, { Component } from 'react'

export class lifecyle extends Component {
  constructor(props){
  super(props);
  this.state={
    count:0
  }
  }
  render() {
    return (
      <div>
    <h1>{this.state.count}</h1>
      </div>
    )
  }
}

export default lifecyle

