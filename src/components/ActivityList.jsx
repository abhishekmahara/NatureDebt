import React from 'react'
import { ACTIVITY_TYPES } from '../utils/contants'

const ActivityList = () => {
  return (
    <div>
      <h3>
        Suppored Actiities
      </h3>
      <ul>{ACTIVITY_TYPES.map((activity)=>(
        <li><strong>{activity.label}</strong>— Impact Points:{" "}
            {activity.defaultPoints}</li>
      ))}
</ul>
    </div>
  )
}

export default ActivityList
