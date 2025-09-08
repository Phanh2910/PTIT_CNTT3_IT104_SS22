import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Ex03() {
  return (
    <div style={{display: 'flex', gap: '20px'}}>
      <div>
        <Card style={{ width: '200px' }}>
      <Card.Img variant="top" src="https://cafefcdn.com/203337114487263232/2025/3/26/2wh8r1248-17429578472001669723141-0-64-658-1117-crop-1742957852229465987790-1742971791745-1742971791827330690346.jpeg" />
      <Card.Body>
        <Card.Title>Mac book Air 2018</Card.Title>
        <Card.Text>
          The reason i sell this is because is too much power 4 what i need
        </Card.Text>
        <Button variant="primary">Xem chi tiết</Button>
        <p>30.000.000 đ</p>
      </Card.Body>
    </Card>
      </div>
      <br />
      <div>
        <Card style={{ width: '230px' }}>
      <Card.Img variant="top" src="https://cafefcdn.com/203337114487263232/2025/3/26/2wh8r1248-17429578472001669723141-0-64-658-1117-crop-1742957852229465987790-1742971791745-1742971791827330690346.jpeg" />
      <Card.Body>
        <Card.Title>Mac book Pro 2019</Card.Title>
        <Card.Text>
          The reason i sell this is because is too much power 4 what i need
        </Card.Text>
        <Button variant="primary">Xem chi tiết</Button>
        <p>30.000.000 đ</p>
      </Card.Body>
    </Card>
      </div>
    </div>
  )
}

export default Ex03
