import { useState } from 'react';
import styles from './App.module.css';

// 초기 데이터: 컴포넌트 외부에 선언하여 불필요한 재생성을 방지합니다.
const initialUsers = [
  { id: 'u3', name: '박노드', email: 'parknode@example.com', score: 85 },
  { id: 'u1', name: '김코딩', email: 'kimcoding@example.com', score: 92 },
  { id: 'u2', name: '이해커', email: 'leehacker@example.com', score: 78 },
  { id: 'u8', name: '윤스테이트', email: 'yoonstate@example.com', score: 88 },
  { id: 'u5', name: '정자바', email: 'jeongjava@example.com', score: 95 },
  { id: 'u10', name: '송이벤트', email: 'songevent@example.com', score: 73 },
  { id: 'u4', name: '최리액트', email: 'choireact@example.com', score: 81 },
  { id: 'u7', name: '오컴포넌트', email: 'ohcomponent@example.com', score: 90 },
  { id: 'u6', name: '한스크립트', email: 'hanscript@example.com', score: 76 },
  { id: 'u9', name: '강프롭스', email: 'kangprops@example.com', score: 87 },
];

function App() {
  // 1. users 데이터를 state로 관리합니다.
  const [users, setUsers] = useState(initialUsers);

  const handleDelete = (userId) => {
    setUsers((prev) => prev.filter((user) => user.id !== userId));
  };

  const handleSortByName = () => {
    setUsers((prev) => prev.toSorted((a, b) => a.name.localeCompare(b.name)));
  };

  const handleSortBySocre = () => {
    setUsers((prev) => prev.toSorted((a, b) => b.score - a.score));
  };

  const totalScore = initialUsers.reduce((acc, current) => {
    return acc + current.score;
  }, 0);

  return (
    <div className={styles.appContainer}>
      <h1>유저 목록</h1>
      <p>전체 점수: {totalScore}</p>
      <ul className={styles.userList}>
        {users.map(({ id, name, email, score }) => {
          return (
            <li key={id} className={styles.userItem}>
              <div>
                <strong>{name}</strong>
                <strong>{email}</strong>
                <strong>{score}</strong>
              </div>
              <button onClick={() => handleDelete(id)}>삭제</button>
            </li>
          );
        })}
      </ul>
      <button onClick={handleSortByName}>이름 순 정렬</button>
      <button onClick={handleSortBySocre}>점수 정렬</button>
    </div>
  );
}

export default App;
