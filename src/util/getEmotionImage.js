import health from './../assets/health.png'
import bicycle from './../assets/bicycle.png'
import running from './../assets/running.png'
import pilates from './../assets/pilates.png'
import soccer from './../assets/soccer.png'

export const getEmotionImage = (emotionId) => {

  switch(emotionId) {
    case 1: return health;
    case 2: return bicycle;
    case 3: return running;
    case 4: return pilates;
    case 5: return soccer;
    default:return null
  }
  
}


