import React, { useEffect, useState } from 'react'
import API from '../Api';
import ART from './ART';
import Support from './Support';


const Home = () => {
    const [data1, setData1] = useState([]);
    const [data2, setData2] = useState([]);
    const [data3, setData3] = useState([]);
    const [data4, setData4] = useState([]);

    useEffect(() => {
        getAsyncData1();
        getAsyncData2();
        getAsyncData3();
        getAsyncData4();

    }, []);

    
    const getAsyncData1 = async () => {
        const datasetId = "d_f431af082e77221c453895ebdc3e57ba"

        const resp = await API.get(
        "/api/action/datastore_search?resource_id=" + datasetId
        ); 
        if (resp.status === 200) {
            console.log(resp);
            setData1(resp.data.result.records[0]);
        }
    };

    const getAsyncData2 = async () => {
      const datasetId2 = "d_713e8c4fd88c64a7b7e55e9c2643e936"

      const resp = await API.get(
        "/api/action/datastore_search?resource_id=" + datasetId2
    );
      if (resp.status === 200) {
        console.log(resp);
        setData2(resp.data.result.records[0]);
      };
    };

    const getAsyncData3 = async () => {
      const datasetId3 = "d_98e8d8ba612a748413c439550c3c6942"

      const resp = await API.get(
        "/api/action/datastore_search?resource_id=" + datasetId3
    );
      if (resp.status === 200) {
        console.log(resp);
        setData3(resp.data.result.records[0]);
      };
    };

    const getAsyncData4 = async () => {
      const datasetId4 = "d_ac42b0ea4ae0528bc9dbef90f0658f2b"

      const resp = await API.get(
        "/api/action/datastore_search?resource_id=" + datasetId4
    );
      if (resp.status === 200) {
        console.log(resp);
        setData4(resp.data.result.records[0]);
      };
    };

  return (
    <>
    <h3>Active Cases Overview</h3>
    <table className='table-container'>
      <tbody>
        <tr>
          <th>Date</th>
          <th>Average Daily Estimated</th>
          <th>Weekends or Public Holidays</th>
        </tr>
        <tr key={data1._id}>
          <td>{data1.Date}</td>
          <td>{data1?.["7day_Moving_Average_Daily_Estimated_Numbers_of_COVID_19_Infections"]}</td>
          <td>{data1.Weekends_or_Public_Holidays}</td>
        </tr>
      </tbody>
    </table>

    <h3>Vaccination Overview</h3>
    <table className='table-container'>
      <tbody>
        <tr>
          <th>Vacc Date</th>
          <th>Received At Least One Dose</th>
          <th>Completed Primary Series</th>
          <th>Has Minimum Protection</th>
        </tr>
          <tr key={data2._id}>
            <td>{data2.vacc_date}</td>
            <td>{data2.received_at_least_one_dose}</td>
            <td>{data2.full_regimen}</td>
            <td>{data2.minimum_protection}</td>
        </tr>
      </tbody>
    </table>

    <h3>Number in ICU / hospitalisation Overview</h3>
    <table className='table-container'>
      <tbody>
        <tr>
          <th>Epi Week</th>
          <th>New Admission Type</th>
          <th>Count</th>
        </tr>
          <tr key={data3._id}>
            <td>{data3.epi_week}</td>
            <td>{data3.new_admisison_type}</td>
            <td>{data3.count}</td>
        </tr>
      </tbody>
    </table>

    <h3>Number in ICU Availablity Overview</h3>
    <table className='table-container'>
      <tbody>
        <tr>
          <th>Epi Week</th>
          <th>Status</th>
          <th>Count</th>
        </tr>
        <tr key={data4._id}>
          <td>{data4.epi_week}</td>
          <td>{data4.status}</td>
          <td>{data4.count}</td>
        </tr>
      </tbody>
    </table>

    <br />
    <div className="icons">
      <br />
      <ART />
      <br />
      <Support />
    </div>
    </>
  )
}

export default Home