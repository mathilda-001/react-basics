import React from 'react'
import MadeGoal from './MadeGoal';
import MissedGoal from './MissedGoal';

const TenaryOperator = ({isGoal}) => {
  return isGoal ? <MadeGoal/> : <MissedGoal/>
    
  
}

export default TenaryOperator;