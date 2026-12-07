import React, { useContext } from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import Editor from '../components/Editor'
import { useNavigate } from 'react-router-dom'
import { DiaryDispatchContext } from '../App'
import useTitle from '../hooks/useTitle'

const New = () => {
  useTitle('새로운 운동 기록 쓰기')

  const nav = useNavigate();
  const {onCreate} = useContext(DiaryDispatchContext);

  const onSubmit = (input) => {
    onCreate(
      input.createdDate.getTime(),
      input.emotionId,
      input.content
    )
  }

  nav('/', {replace:true})

  return (

    <div>
      <Header 
        title="새 운동 기록 쓰기"
        leftChild={<Button onClick={() => nav(-1)} text="뒤로 가기"/>}
      />
      <Editor onSubmit={onSubmit}/>
    </div>
  )
}

export default New