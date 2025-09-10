"use client"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { useEffect, useRef, useState } from "react"
import styled from "styled-components"
import { Slider, Typography, Box } from "@mui/material"
import ApexCharts from "apexcharts"

const Container = styled(Box)`
  display: flex;
  height: 100vh;
`

const Leftcontainer = styled(Box)`
  flex: 1;
  padding: 20px;
`

const Rightcontainer = styled(Box)`
  flex: 1;
  padding: 20px;
`

const Top = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`

const Smallboxholder = styled(Box)`
  display: flex;
`

const First = styled(Typography)`
  margin-right: 10px;
`

const First2 = styled(Typography)`
  margin-right: 10px;
`

const ChartContainer = styled(Box)`
  height: 300px;
`

const PieChartContainer = styled(Box)`
  height: 300px;
`

const SlidersContainer = styled(Box)`
  margin-top: 20px;
`

const SliderGroup = styled(Box)`
  margin-bottom: 20px;
`

const Chartcomponent = () => {
  const chartRef = useRef(null)

  const [sliderValues, setSliderValues] = useState({
    desktop: 400,
    mobile: 300,
    tablet: 300,
  })

  useEffect(() => {
    // Dynamically import ApexCharts to avoid SSR issues
    const loadChart = async () => {
      const options = {
        series: [
          {
            name: "Series 1",
            data: [31, 40, 28, 51, 42, 109, 100, 85, 65, 78, 92, 55],
          },
          {
            name: "Series 2",
            data: [11, 32, 45, 32, 34, 52, 41, 38, 29, 45, 67, 43],
          },
        ],
        chart: {
          height: 300,
          width: "85%",
          type: "area",
          zoom: {
            enabled: true,
            type: "x",
            autoScaleYaxis: true,
            zoomedArea: {
              fill: {
                color: "#90CAF9",
                opacity: 0.4,
              },
              stroke: {
                color: "#0D47A1",
                opacity: 0.4,
                width: 1,
              },
            },
          },
          toolbar: {
            autoSelected: "zoom",
          },
        },
        dataLabels: {
          enabled: false,
        },
        stroke: {
          curve: "smooth",
        },
        fill: {
          type: "gradient",
          gradient: {
            shadeIntensity: 1,
            inverseColors: false,
            opacityFrom: 0.5,
            opacityTo: 0,
            stops: [0, 90, 100],
          },
        },
        xaxis: {
          type: "category",
          categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        },
        tooltip: {
          x: {
            format: "MMM",
          },
        },
        colors: ["#4680ff", "#1ABC9C"],
      }

      if (chartRef.current) {
        const chart = new ApexCharts(chartRef.current, options)
        chart.render()

        // Cleanup function
        return () => {
          chart.destroy()
        }
      }
    }

    loadChart()
  }, [])

  const pieData = [
    { name: "Desktop", value: sliderValues.desktop },
    { name: "Mobile", value: sliderValues.mobile },
    { name: "Tablet", value: sliderValues.tablet },
    { name: "Other", value: 200 },
  ]

  const RADIAN = Math.PI / 180
  const COLORS = ["#04A9F5", "#2BFFF8", "#DEBCFF", "#FF6B6B"]

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + radius * Math.cos(-(midAngle ?? 0) * RADIAN)
    const y = cy + radius * Math.sin(-(midAngle ?? 0) * RADIAN)

    return (
      <text x={x} y={y} fill="white" textAnchor={x > cx ? "start" : "end"} dominantBaseline="central">
        {`${((percent ?? 1) * 100).toFixed(0)}%`}
      </text>
    )
  }

  const handleSliderChange = (device) => (event, newValue) => {
    setSliderValues((prev) => ({
      ...prev,
      [device]: newValue,
    }))
  }

  return (
    <Container>
      <Leftcontainer>
        <Top>
          <h3>Real-time Analytics</h3>
          <Smallboxholder>
            <First>7D</First>
            <First2>30D</First2>
            <First>7D</First>
          </Smallboxholder>
        </Top>
        <ChartContainer>
          <div ref={chartRef} id="chart"></div>
        </ChartContainer>
      </Leftcontainer>

      <Rightcontainer>
        <Top>
          <h3>Device Analytics</h3>
        </Top>
        <PieChartContainer>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </PieChartContainer>

        <SlidersContainer>
          <Box sx={{ padding: "0 25px" }}>
            <SliderGroup>
              <Typography variant="body2" sx={{ color: "#1d2630", fontWeight: 500, marginBottom: 1 }}>
                Desktop: {sliderValues.desktop}
              </Typography>
              <Slider
                value={sliderValues.desktop}
                onChange={handleSliderChange("desktop")}
                min={0}
                max={1000}
                sx={{
                  color: "#04A9F5",
                  "& .MuiSlider-thumb": {
                    backgroundColor: "#04A9F5",
                  },
                  "& .MuiSlider-track": {
                    backgroundColor: "#04A9F5",
                  },
                }}
              />
            </SliderGroup>

            <SliderGroup>
              <Typography variant="body2" sx={{ color: "#1d2630", fontWeight: 500, marginBottom: 1 }}>
                Mobile: {sliderValues.mobile}
              </Typography>
              <Slider
                value={sliderValues.mobile}
                onChange={handleSliderChange("mobile")}
                min={0}
                max={1000}
                sx={{
                  color: "#2BFFF8",
                  "& .MuiSlider-thumb": {
                    backgroundColor: "#2BFFF8",
                  },
                  "& .MuiSlider-track": {
                    backgroundColor: "#2BFFF8",
                  },
                }}
              />
            </SliderGroup>

            <SliderGroup>
              <Typography variant="body2" sx={{ color: "#1d2630", fontWeight: 500, marginBottom: 1 }}>
                Tablet: {sliderValues.tablet}
              </Typography>
              <Slider
                value={sliderValues.tablet}
                onChange={handleSliderChange("tablet")}
                min={0}
                max={1000}
                sx={{
                  color: "#DEBCFF",
                  "& .MuiSlider-thumb": {
                    backgroundColor: "#DEBCFF",
                  },
                  "& .MuiSlider-track": {
                    backgroundColor: "#DEBCFF",
                  },
                }}
              />
            </SliderGroup>
          </Box>
        </SlidersContainer>
      </Rightcontainer>
    </Container>
  )
}

export default Chartcomponent
