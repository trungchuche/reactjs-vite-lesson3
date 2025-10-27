import React, { Component } from "react";
export default class StudentInfoComponent extends Component {
    constructor(props) {
        super(props); // khởi tạo state trạng thái dữ liệu
        this.state = {
            User: {
                id: 1,
                name: "Nguyen Van A",
                age: 20,
                address: "Hanoi, Vietnam"
            }
        };
    }
    render() {
        const { User } = this.state; // Lấy dữ liệu từ state
        return (
            <div style={{ border: "1px solid black", width: "300px", padding: "10px", fontFamily: "Arial" }}>
                <h2>Student Information</h2>
                <table border={1} width="100%" cellPadding={5} cellSpacing={0}>
                    <thead>
                        <tr>
                            <th>id</th>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Address</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>{User.id}</td>
                            <td>{User.name}</td>
                            <td>{User.age}</td>
                            <td>{User.address}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        );
    }
}