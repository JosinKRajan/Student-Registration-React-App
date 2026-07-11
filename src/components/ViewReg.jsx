import React, { useState, useEffect } from 'react'
import axios from 'axios'
import NavigationBar from './NavigationBar'

const ViewReg = () => {
    const [data, changeData] = useState([])
    const fetchData = () => {
        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/placement.json").then(
            (response) => {
                changeData(response.data)
            }
        ).catch()
    }
    useEffect(
        () => {
            fetchData()
        },[]
    )
    return (
        <div>
            <NavigationBar/>
            <h2 className="text-center p-5">Employee Details</h2>
            <table className="table table-hover">
                <thead>
                    <tr>
                        <th scope="col">RegNO</th>
                        <th scope="col">Full Name</th>
                        <th scope="col">aadhar Number</th>
                        <th scope="col">email ID</th>
                        <th scope="col">Phone no</th>
                        <th scope="col">Branch</th>
                        <th scope="col">sslc Mark</th>
                        <th scope="col">plus two mark</th>
                        <th scope="col">ugDegree</th>
                        <th scope="col">ugMark</th>
                        <th scope="col">pgDegree</th>
                        <th scope="col">pgMark</th>

                    </tr>
                </thead>
                <tbody>
                    {data.map(
                        (value, index) => {
                            return (

                                <tr key={index}>
                                    <th scope="row">{value.regNo}</th>
                                    <td>{value.fullName}</td>
                                    <td>{value.aadharNumber}</td>
                                    <td>{value.email}</td>
                                    <td>{value.phoneNumber}</td>
                                    <td>{value.branch}</td>
                                    <td>{value.sslcMark}</td>
                                    <td>{value.plusTwoMark}</td>
                                    <td>{value.ugDegree}</td>
                                    <td>{value.ugMark}</td>
                                    <td>{value.pgDegree}</td>
                                    <td>{value.pgMark}</td>
                                </tr>
                            )
                        }
                    )}
                </tbody>
            </table>
        </div>
    )
}
export default ViewReg