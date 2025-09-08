import React from "react";
import Button from 'react-bootstrap/Button';

export default function Ex08() {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <form style={{ width: "350px" }}>
        <h1>Đăng Ký Tài Khoản</h1>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
          <div style={{ flex: 1, marginRight: "5px" }}>
            <div>Email</div>
            <input type="text" />
          </div>
          <div style={{ flex: 1, marginLeft: "5px" }}>
            <div>Mật Khẩu</div>
            <input type="password" />
          </div>
        </div>

        <div>
          <div>Họ Và tên</div>
          <input
            style={{ width: "98%" }}
            type="text"
            placeholder="Ví dụ: Nguyen Van A"
          />
        </div>
        <div>
          <div>Địa chỉ</div>
          <input
            style={{ width: "98%" }}
            type="text"
            placeholder="Ví dụ: 123 Nguyen Van B, Q1, TP.HCM"
          />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ flex: 1, marginRight: "5px" }}>
            <div>Thành phố</div>
            <select id="">
              <option value="">Thành Phố Huế</option>
            </select>
          </div>
          <div style={{ flex: 1, margin: "0 5px" }}>
            <div>Quận</div>
            <select id="">
              <option value="">Thôn Vĩ Dạ</option>
            </select>
          </div>
          <div style={{ flex: 1, marginLeft: "5px" }}>
            <div>Mã bưu điện</div>
            <input type="text" />
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button variant="primary">Submit</Button>
        </div>
      </form>
    </div>
  );
}