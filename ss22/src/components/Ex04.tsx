import React from 'react'
import Dropdown from 'react-bootstrap/Dropdown';

function Ex04() {
  return (
    <div>
      <Dropdown>
      <Dropdown.Toggle variant="success" id="dropdown-basic">
        Nguyễn Văn Nam
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1">Cài Đặt</Dropdown.Item>
        <Dropdown.Item href="#/action-2">Đổi Mật Khẩu</Dropdown.Item>
        <Dropdown.Item href="#/action-3">Đăng Xuất</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
    </div>
  )
}

export default Ex04
