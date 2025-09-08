import React from 'react'
import Toast from 'react-bootstrap/Toast';

function Ex07() {
  return (
    <div>
      <Toast>
      <Toast.Header>
        <strong className="me-auto">Cảnh Báo</strong>
      </Toast.Header>
      <Toast.Body>lỗi liên kết máy chủ.</Toast.Body>
    </Toast>
    </div>
  )
}

export default Ex07
