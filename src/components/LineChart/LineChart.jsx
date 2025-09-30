import React, { useState , useEffect } from 'react'
import Chart from 'react-google-charts'

const LineChart = ({ coinHistoricalData }) => {

    const [data, setData] = useState([["Date", "Price"]]);

    useEffect(() => {
        let dataCopy = [["Date", "Price"]];
        if (coinHistoricalData.prices) {
           coinHistoricalData.prices.map((item) => {
            dataCopy.push([`${ new Date(item[0]).toLocaleDateString().slice(0, -5)}`, item[1]]);
           });
           setData(dataCopy);
        }
    }, [coinHistoricalData]);

  return (
    <div>
      <Chart
        chartType="LineChart"
        data={data}
        height="100%"
        legendToggle
      />
    </div>
  )
}

export default LineChart
