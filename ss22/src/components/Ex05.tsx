import React from 'react'
import { Alert } from 'antd';
const onClose = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
  console.log(e, 'I was closed.');
};

function Ex05() {
  return (
    <div>
      <>
    <Alert message="Thêm tài khoản thành công" type="success" closable
      onClose={onClose} />
    <br />
    <Alert message="That's on 4" type="error" closable
      onClose={onClose} />
    <br />
    <Alert message="Tên không đc để trống" type="warning" closable
      onClose={onClose} />
  </>
    </div>
  )
}

export default Ex05
