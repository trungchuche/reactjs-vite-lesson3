import React, { Component } from "react";

export default class ColorApp extends Component {
    constructor(props) {
        super(props);
        this.state = {
            color: 'black'
        };
    }

    componentDidMount() {
        setTimeout(() => {
            this.setState({ color: 'pink' });
        }, 5000);
    }

    render() {
        return (
            <div
                style={{
                    backgroundColor: this.state.color,
                    paddingTop: 20,
                    width: 400,
                    height: 80,
                    margin: 'auto',
                    textAlign: 'center',
                    color: 'white'
                }}
            >
                <h3>Color will change after 5s!</h3>
            </div>
        );
    }
}