import React, { Component } from "react";
export default class StudentInfoComponent extends Component {
    constructor(props) {
        super(props);
        this.state = {
            showInfo: false,
        };
    }

    // ham doi trang thai showInfo
    toggleInfo = () => {
        this.setState((prevState) => ({
            showInfo: !prevState.showInfo,
        }));
    };

    render() {
        return (
            <div style={{ fontFamily: "Arial", margin: "20px" }}>
                {/* Header */}
                <div
                    style={{
                        backgroundColor: "green",
                        color: "white",
                        padding: "15px",
                        fontSize: "24px",
                        fontWeight: "bold",

                    }}
                >
                    Conditional Rendering
                </div>
                {/* nut bam */}
                <button
                    onClick={this.toggleInfo}
                    style={{ marginTop: "15px", padding: "10px", cursor: "pointer" }}
                >
                    {this.state.showInfo ? "Đóng giới thiệt" : "Xem giới thiệu"}
                </button>
                {/* Phần hiển thị thông tin có điều kiện */}
                {this.state.showInfo && (
                    <div
                        style={{
                            marginTop: "15px",
                            padding: "10px",
                            border: "1px solid #ccc",
                            borderRadius: "5px",
                            width: "300px",
                        }}
                    >
                        <h3>Giới thiệu về React</h3>
                        <p>
                            React là một thư viện JavaScript mã nguồn mở được sử dụng để xây dựng giao diện người dùng, đặc biệt là cho các ứng dụng web đơn trang. Nó được phát triển bởi Facebook và cho phép các nhà phát triển tạo ra các thành phần UI có thể tái sử dụng và quản lý trạng thái hiệu quả.
                        </p>
                    </div>
                )}
            </div>
        );
    }
}
