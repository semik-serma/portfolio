import React from 'react'

const home = () => {

  const getNepaliTime = () => {
    return new Date().toLocaleString("ne-NP", {
      timeZone: "Asia/Kathmandu",
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric"
    })
  }

  return (
    <div>
      <div>
        <div>{getNepaliTime()}</div>
        <div>

        </div>
        <div>

        </div>
      </div>
      <div></div>
    </div>
  )
}

export default home
