import React, { useState } from "react";

const Util = ({ data }) => {
  const [b, setB] = useState("");
  const [searchParamBed] = useState(["epi_week"]);
  const [filterParamBed, setFilterParamBed] = useState("epi_week");
  const [visible, setVisible] = useState(3);

  const showMoreItems = () => {
    setVisible((prevValue) => prevValue + 6);
  };

  const showLessItems = () => {
    setVisible((prevValue) => prevValue - 6);
  };

  function search(data) {
    return data.filter((item) => {
      if (item.epi_week == filterParamBed) {
        return searchParamBed.some((newItem) => {
          return (
            item[newItem].toString().toLowerCase().indexOf(b.toLowerCase()) > -1
          );
        });
      } else if (filterParamBed == "epi_week") {
        return searchParamBed.some((newItem) => {
          return (
            item[newItem].toString().toLowerCase().indexOf(b.toLowerCase()) > -1
          );
        });
      }
    });
  }

  return (
    <>
      <h3>Daily Adult ICU Bed Utilisation</h3>
      <p>* Data available from 9th week of 2023 to 41th week of 2023 only</p>
      <table>
        <caption>
          <label 
            htmlFor="search-form">
            <input
              type="search"
              name="search"
              id="search-form"
              className="search-input"
              placeholder="YYYY-WEEK.  eg: 2023-43"
              value={b}
              onChange={(e) => setB(e.target.value) && setFilterParamBed(e.target.value)}
            />
          </label>
          <br />
          <span>Search Week No.</span>
        </caption>
        <tbody>
          <tr>
            <th>Epi Week</th>
            <th>Status</th>
            <th>Count</th>
          </tr>
          {search(data)
            .slice(0, visible)
            .map((a) => {
            return (
              <tr key={a._id}>
                <td>{a.epi_week}</td>
                <td>{a.status}</td>
                <td>{a.count}</td>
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
  );
};

export default Util;
