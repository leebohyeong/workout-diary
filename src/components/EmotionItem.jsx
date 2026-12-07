import React from 'react'
import './EmotionItem.css'
import { getEmotionImage } from '../util/getEmotionImage'

const EmotionItem = ({emotionId, emotionName, isSelected, onClick}) => {
  return (
    <div 
    onClick={onClick}
    className={`EmotionItem ${isSelected ? `item_on_${emotionId}`: ""}`}>
        <img src={getEmotionImage(emotionId)} alt={emotionName} />
        <p>{emotionName}</p>
    </div>
  )
}

export default EmotionItem