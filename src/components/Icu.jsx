import React, { useState } from "react";

const Icu = ({ data }) => {
  const [i, setI] = useState("");
  const [searchParamI] = useState(["epi_week"]);
  const [filterParamI, setFilterParamI] = useState("epi_week");
  const [visible, setVisible] = useState(2);

  const showMoreItems = () => {
    setVisible((prevValue) => prevValue + 6);
  };

  const showLessItems = () => {
    setVisible((prevValue) => prevValue - 6);
  };

  function search(data) {
    return data.filter((item) => {
      if (item.epi_week == filterParamI) {
        return searchParamI.some((newItem) => {
          return (
            item[newItem].toString().toLowerCase().indexOf(i.toLowerCase()) > -1
          );
        });
      } else if (filterParamI == "epi_week") {
        return searchParamI.some((newItem) => {
          return (
            item[newItem].toString().toLowerCase().indexOf(i.toLowerCase()) > -1
          );
        });
      }
    });
  }

  return (
    <>
      <h3>
        Number of new Covid-19 ICU / Hospitalisation admission by Epi-week
      </h3>
      <p>* Data available from 9th week of 2023 to 6th week of 2024 only</p>
      <table>
        <caption>
          <label
            htmlFor="search-form"
          >
            <input
              type="search"
              name="search-form"
              id="search-form"
              className="search-input"
              placeholder="YYYY-WEEK.  eg: 2023-43"
              value={i}
              onChange={(e) => setI(e.target.value) && setFilterParamI(e.target.value)
            }
            />
          </label>
          <br />
          <span> Search Week No.</span>
        </caption>
        <tbody>
          <tr>
            <th>Epi Week</th>
            <th>New Admission Type</th>
            <th>Count</th>
          </tr>
          {search(data)
            .slice(0, visible)
            .map((a) => {
              return (
                <tr key={a._id}>
                  <td>{a.epi_week}</td>
                  <td>{a.new_admisison_type}</td>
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

export default Icu;
