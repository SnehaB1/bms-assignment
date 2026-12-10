import { NumberOutlined, RightOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row } from "antd";
import React from "react";
import { connect } from "react-redux";
import { updateList } from "../../actions/assignment-1";
import "../style.css";

class Assignment1 extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      arrayList: [],
      duplicateValues: [],
      uniqueValues: []
    }
  }

  componentDidMount() {
    this.init();
    // console.log(arrayList, tempArray)

  }

  init = () => {
    const { numberList } = this.props;
    const tempArray = [];

    Object.keys(numberList).map(function (key) {
      return tempArray.push(numberList[key]);
    });

    this.setState({ arrayList: tempArray });
  }

  formRef = React.createRef();

  hasErrors = () => {
    const form = this.formRef.current;
    return !!form && form.getFieldsError().some(({ errors }) => errors.length > 0);
  }

  updateArrayList = () => {
    const { arrayList, duplicateValues, uniqueValues } = this.state;

    duplicateValues.map((item) => {
      return this.deleteValueFromArray(arrayList, item)
    })

    uniqueValues.map((item) => {
      return this.addValueToArray(arrayList, item)
    })

  }

  appendValuesBetweenRange = (array, range) => {
    const splitRange = range.split("-");
    const a = parseInt(splitRange[0]);
    const b = parseInt(splitRange[1]);

    if (b >= a) {
      let i = a;
      for (i = a; i <= b; ++i) {
        array.push(parseInt(i));
      }
    }

    return array;
  }

  deleteValueFromArray = (array, value) => {
    let index = array.indexOf(value);

    if (index > -1) {
      array.splice(index, 1);
    }

    return array.sort(function (a, b) { return a - b });
  }

  addValueToArray = (array, value) => {
    array.push(value);

    return array.sort(function (a, b) { return a - b });
  }

  handleSubmit = values => {
    const { updateList } = this.props;
    const { arrayList } = this.state;

    Array.prototype.diff = function (a) {
      return this.filter(function (i) { return a.indexOf(i) < 0; });
    };

    // split values
    const splittedValues = values.inputNumber.split(",");

    splittedValues.map((item) => {

      //remove if not a number
      if (isNaN(item)) {
        this.deleteValueFromArray(splittedValues, item);
      }

      //code for range
      if (item.includes("-")) {
        this.appendValuesBetweenRange(splittedValues, item);
        this.deleteValueFromArray(splittedValues, item);
        // return true
      }
      return true;
    });

    // string to number type change
    for (let j = 0; j < splittedValues.length; j++) {
      splittedValues[j] = +splittedValues[j];
    }

    // duplicate Value
    let duplicateValues = splittedValues.filter(val => arrayList.includes(val));
    
    // unique values
    let uniqueValues = splittedValues.diff(duplicateValues);
    
    this.setState({
      duplicateValues,
      uniqueValues
    });

    // add unique values to array
    uniqueValues.map((item) => {
      return this.addValueToArray(arrayList, item)
    })

    // update redux store
    updateList(arrayList);
  };

  render() {
    const { arrayList, duplicateValues, uniqueValues } = this.state;

    return (
      <div>
        <Row>
          <Col>
            <h2 className="heading">Assignment #1</h2>
          </Col>
        </Row>
        <Row align="middle" className="form-container">
          <Col span={12} offset={6} >
            <Card className="card-container">
              <Form name="assgn1" ref={this.formRef} layout="inline" onFinish={this.handleSubmit} className="form">
                <Form.Item
                  name="inputNumber"
                  rules={[{ required: true, message: 'Please input numbers!' }]}
                  extra="E.g. 67, 78, 98-103"
                >
                  <Input
                    prefix={<NumberOutlined style={{ color: 'rgba(0,0,0,.25)' }} />}
                    placeholder="Input Numbers"
                  />
                </Form.Item>
                <Form.Item shouldUpdate>
                  {() => (
                    <Button type="primary" htmlType="submit" disabled={this.hasErrors()}>
                      GO
                      <RightOutlined />
                    </Button>
                  )}
                </Form.Item>
              </Form>

              <Row className="result">
                <Col>
                  {
                    duplicateValues.length > 0 &&
                    <p>
                      <b style={{ color: "#ff0000" }}>Duplicate Values: </b>
                      {duplicateValues.join(", ")}
                    </p>
                  }
                  {
                    uniqueValues.length > 0 &&
                    <p>
                      <b style={{ color: "#4BB543" }}>Unique Values(added to list): </b>
                      {uniqueValues.join(", ")}
                    </p>
                  }
                  <p>
                    <b style={{ color: "#1890ff" }}>Current List: </b>
                    {arrayList.join(", ")}
                  </p>
                </Col>
              </Row>

            </Card>
          </Col>
        </Row>
      </div>
    )
  }
}

const mapStateToProps = (state) => {
  const { assignment1 } = state;
  // console.log(state);
  return {
    numberList: assignment1
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    updateList: (list) => dispatch(updateList(list))
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Assignment1);