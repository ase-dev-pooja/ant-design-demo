import React, { useState, useEffect, useRef } from "react";
import { Form, Input, Button, Table, InputNumber, Modal } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { addNewuser, deleteUsers, edituser } from "./redux/action";
import { Space } from "antd";
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { Pagination } from "antd";

const layout = {
  labelCol: {
    span: 4,
  },
  wrapperCol: {
    span: 19,
  },
};
const tailLayout = {
  wrapperCol: {
    offset: 11,
    span: 16,
  },
};

const useResetFormOnCloseModal = ({ form, visible }) => {
  const prevVisibleRef = useRef();
  useEffect(() => {
    prevVisibleRef.current = visible;
  }, [visible]);
  const prevVisible = prevVisibleRef.current;
  useEffect(() => {
    if (!visible && prevVisible) {
      form.resetFields();
    }
  }, [visible]);
};

function App() {
  const data = useSelector(state => state)
  const [pagination, setpagination] = useState({
    offset: 0,
    currentPageElements: [],
    elementsPerPage: 5,
    pagesCount: 1,
    allElements: [],
    totalElementsCount: data.dataSource.length
  })
  useEffect(() => {
    setpagination((page) => (console.log(page), {
      ...page,
      allElements: data.dataSource,
      pagesCount: Math.ceil(page.totalElementsCount / page.elementsPerPage),
      currentPageElements: data.dataSource.slice(page.offset, page.offset + page.elementsPerPage)
    }))
  }, [])
  const [columns] = useState([
    {
      title: 'Id',
      dataIndex: 'key',
      key: 'id',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age',
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Action',
      key: 'action',
      render: (text, record) => (
        <Space size="middle">
          <a style={{ fontSize: '20px' }} onClick={(e) => { editusers(record, e); }}><FaEdit /></a>
          <a style={{ fontSize: '20px' }} onClick={(e) => { deleteUser(record.key, e); }}><AiFillDelete /></a>
        </Space>
      ),
    },
  ]);
  const [visible, setVisible] = useState(false);
  const [edit, setEdit] = useState(null);
  const [user, setuser] = useState([
    {
      name: 'name',
      value: '',
    },
    {
      name: 'age',
      value: '',
    },
    {
      name: 'address',
      value: '',
    },
  ])
  const dispatch = useDispatch();

  const [form] = Form.useForm();
  useResetFormOnCloseModal({
    form,
    visible,
  });

  const addNewdata = () => {
    console.log(user);
    const Name = user.filter(item => item.name[0] === 'name')[0].value;
    const Age = user.filter(item => item.name[0] === 'age')[0].value;
    const Address = user.filter(item => item.name[0] === 'address')[0].value;

    dispatch(addNewuser(Name, Age, Address))
    const newdata = user.map((item) => {
      return { ...item, value: '' }
    });
    setuser(newdata)
    setVisible(false)
  }
  const editData = () => {
    console.log(user);
    const Name = user.filter(item => item.name[0] === 'name')[0].value;
    const Age = user.filter(item => item.name[0] === 'age')[0].value;
    const Address = user.filter(item => item.name[0] === 'address')[0].value;

    dispatch(edituser(edit.key, Name, Age, Address))
    const newdata = user.map((item) => {
      return { ...item, value: '' }
    });
    setuser(newdata)
    setEdit(null)
    setVisible(false)
  }

  const deleteUser = (key, e) => {
    dispatch(deleteUsers(key))
  }
  const editusers = (record, e) => {
    setVisible(true)
    setuser([
      {
        name: 'name',
        value: record.name,
      },
      {
        name: 'age',
        value: record.age,
      },
      {
        name: 'address',
        value: record.address,
      },
    ])
    setEdit(record);
  }

  const showUserModal = () => {
    setVisible(true);
  };

  const hideUserModal = () => {
    setVisible(false);
  };

  const handlePageClick = (pageNumber) => {
    const { elementsPerPage } = pagination;
    const currentPage = pageNumber - 1;
    const offset = currentPage * elementsPerPage;
    setpagination({
      offset,
      currentPageElements: data.dataSource.slice(offset, offset + elementsPerPage)
    });
  }
  return (
    <div className="App">
      <Form
        {...layout}
        name='basic'
      >
        <Form.Item {...tailLayout}>
          <Button
            type='primary'
            htmlType="button"
            onClick={showUserModal}
          >
            Add User
          </Button>
        </Form.Item>
      </Form>

      <Modal title="User Details" visible={visible} onOk={edit ? editData : addNewdata} onCancel={hideUserModal}>
        <Form
          {...layout}
          form={form}
          name="userForm"
          fields={user}
          onFieldsChange={(_, allFields) => {
            setuser(allFields);
          }}
        >
          <Form.Item
            label='Name'
            name='name'
            rules={[
              {
                required: false,
                message: 'Please enter Name!'
              }
            ]}
          >
            <Input name='name' />
          </Form.Item>
          <Form.Item
            label='Age'
            name='age'
            rules={[
              {
                required: false,
                message: 'Please enter Age!'
              }
            ]}
          >
            <InputNumber name='age' />
          </Form.Item>
          <Form.Item
            label='Address'
            name='address'
            rules={[
              {
                required: false,
                message: 'Please enter Address!'
              }
            ]}
          >
            <Input name='address' />
          </Form.Item>
        </Form>
      </Modal>
      <Table dataSource={data.dataSource} columns={columns} />
      <Pagination
        defaultCurrent={1}
        onChange={handlePageClick}
        size="small"
        total={pagination.totalElementsCount}
        // showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} items`}
        pageSize={pagination.elementsPerPage}
        showSizeChanger={true}
      />
    </div>
  );
}

export default App;
