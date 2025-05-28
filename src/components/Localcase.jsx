import * as React from 'react';
import { useState } from 'react';

const Localcase = ({ data }) => {
  const [r, setR] = useState('');
  const [searchParamLC] = useState(["Date"]);
  const [filterParam, setFilterParam] = useState("Date");
  const [visible, setVisible] = useState(5);

  const showMoreItems = () => {
    setVisible((prevValue) => prevValue + 5);
  };

  const showLessItems = () => {
    setVisible((prevValue) => prevValue - 5);
  };

  function search(data) {
    return data.filter((item) => {
      if (item.Date == filterParam) {
        return searchParamLC.some((newItem) => {
          return (
            item[newItem].toString().toLowerCase().indexOf(r.toLowerCase()) > -1
          );
        });
      } else if (filterParam == "Date") {
        return searchParamLC.some((newItem) => {
          return (
            item[newItem].toString().toLowerCase().indexOf(r.toLowerCase()) > -1
          );
        });
      }
    });
  };

  return (
    <>
      <h3 className="child-header">Number of Local Cases based 7-days Estimated </h3>
      <p>* Data available from 13 Dec 2023 to 2 Jan 2024 only</p>
      <table>
        <caption>
          <label htmlFor="search-form">
            <input
              type="search"
              name="search-form"
              id="search-form"
              className="search-input"
              placeholder="YYYY-MM-DD"
              value={r}
              onChange={(e) => setR(e.target.value) && setFilterParam(e.target.value)}
            />
          </label>
          <br />
          <span> Search Date</span>
        </caption>
        <tbody>
          <tr>
            <th>Date</th>
            <th>Average Daily Estimated</th>
            <th>Weekends or Public Holidays</th>
          </tr>
          {search(data)
            .slice(0, visible)
            .map((a) => {
              return (
                <tr key={a._id}>
                <td>{a.Date}</td>
                <td>{a?.["7day_Moving_Average_Daily_Estimated_Numbers_of_COVID_19_Infections"]}</td>
                <td>{a.Weekends_or_Public_Holidays}</td>
                </tr>
                
              );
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

export default Localcase