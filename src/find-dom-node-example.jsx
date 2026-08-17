import { Component } from "react";
import { findDOMNode } from "react-dom";

class Example extends Component {
  componentDidMount() {
    const element = findDOMNode(this);

    console.log(element);
  }

  render() {
    return <h1>findDOMNode Example</h1>;
  }
}

export default Example;
