import React, { useState } from 'react'

const Vac = ({data}) => {
    const [v, setV] = useState("");
    const [searchParamV] = useState(["vacc_date"]);
    const [filterParam, setFilterParam] = useState("vacc_date");
    const [visible, setVisible] = useState(5);

    const showMoreItems = () => {
      setVisible((prevValue) => prevValue + 5);
    }

    const showLessItems = () => {
      setVisible((prevValue) => prevValue - 5);
    }

    function search(data) {
      return data.filter((item) => {
        if (item.Date == filterParam) {
          return searchParamV.some((newItem) => {
            return (
              item[newItem].toString().toLowerCase().indexOf(v.toLowerCase()) > -1
            )
          });
        } else if (filterParam == "vacc_date") {
          return searchParamV.some((newItem) => {
            return (
              item[newItem].toString().toLowerCase().indexOf(v.toLowerCase()) > -1
            )
          })
        }
      })
    };


  return (
    <>
    <h3 className='child-header'>Progress of COVID-19 Vaccination</h3>
    <p>* Data available from 30 Dec 2020 to 8 April 2021 only</p>
    <table>
      <caption>
        <label htmlFor='search-form' >
          <input
            type='search'
            name='search-form'
            id='search-form'
            className='search-input'
            placeholder='YYYY-MM-DD'
            value={v}
            onChange={(e) => setV(e.target.value) && setFilterParam(e.target.value)}
          />
        </label>
        <br />
        <span>Search Date</span>
      </caption>
      <tbody>
        <tr>
          <th>Vacc Date</th>
          <th>Received At Least One Dose</th>
          <th>Completed Primary Series</th>
          <th>Has Minimum Protection</th>
        </tr>
        {search(data)
          .slice(0, visible)
          .map((a) => {
          return (
            <tr key={a._id}>
              <td>{a.vacc_date}</td>
              <td>{a.received_at_least_one_dose}</td>
              <td>{a.full_regimen}</td>
              <td>{a.minimum_protection}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
    <div className="button-place">
      <button onClick={showMoreItems}>Show more</button>
      <button onClick={showLessItems}>Show less</button>
    </div>

    </>
  )
}

export default Vac