import { useState, useEffect, useContext } from 'react';
import { useRouter } from 'next/router';
import { Card, Button, Skeleton, Modal, Form, Input, message, Layout, Menu } from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined, HomeOutlined, DashboardOutlined, BookOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { AppContext } from '@/context/AppContext';

const { Content, Sider } = Layout;

export default function BookDetail({ book }) {
  const router = useRouter();
  const [loading, setLoading] = useState(!book);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    if (!book && !router.isFallback) {
      setLoading(false);
    }
  }, [book, router.isFallback]);

  const handleBack = () => {
    router.back();
  };

  const handleEdit = () => {
    form.setFieldsValue(book);
    setEditModalVisible(true);
  };

  const handleDelete = () => {
    message.success('Book deleted (simulated)');
  };

  const handleEditSubmit = (values) => {
    message.success('Book updated (simulated)');
    setEditModalVisible(false);
  };

  if (router.isFallback || loading) {
    return (
      <Layout style={{ minHeight: '100vh' }}>
        <Content style={{ padding: '24px' }}>
          <Skeleton active />
          <Skeleton active />
          <Skeleton active />
        </Content>
      </Layout>
    );
  }

  if (!book) {
    return <div>Book not found</div>;
  }

  const { theme } = useContext(AppContext);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={200} style={{ background: theme === 'dark' ? '#001529' : '#fff' }}>
        <Menu
          mode="inline"
          defaultSelectedKeys={['books']}
          style={{ height: '100%', borderRight: 0 }}
          theme={theme === 'dark' ? 'dark' : 'light'}
        >
          <Menu.Item key="home" icon={<HomeOutlined />}>
            <Link href="/">Home</Link>
          </Menu.Item>
          <Menu.Item key="dashboard" icon={<DashboardOutlined />}>
            <Link href="/dashboard">Dashboard</Link>
          </Menu.Item>
          <Menu.Item key="books" icon={<BookOutlined />}>
            <Link href="/books">Books</Link>
          </Menu.Item>
        </Menu>
      </Sider>
      <Layout>
        <Content style={{ padding: '24px', background: theme === 'dark' ? '#000' : '#fff' }}>
          <Button icon={<ArrowLeftOutlined />} onClick={handleBack} style={{ marginBottom: '16px' }}>
            Back
          </Button>
          <Card
            cover={<img alt={book.title} src={book.thumbnail} style={{ maxWidth: '200px', height: 'auto' }} />}
            actions={[
              <Button icon={<EditOutlined />} onClick={handleEdit}>Edit Book</Button>,
              <Button icon={<DeleteOutlined />} danger onClick={handleDelete}>Delete Book</Button>,
            ]}
          >
            <Card.Meta
              title={book.title}
              description={book.description}
            />
            <p><strong>Price:</strong> ${book.price}</p>
            <p><strong>Discount:</strong> {book.discountPercentage}%</p>
            <p><strong>Category:</strong> {book.category}</p>
            <p><strong>Rating:</strong> {book.rating}</p>
            <p><strong>Stock:</strong> {book.stock}</p>
            <p><strong>Brand:</strong> {book.brand}</p>
          </Card>
          <Modal
            title="Edit Book"
            visible={editModalVisible}
            onCancel={() => setEditModalVisible(false)}
            onOk={() => form.submit()}
          >
            <Form form={form} onFinish={handleEditSubmit}>
              <Form.Item name="title" label="Title" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item name="description" label="Description">
                <Input.TextArea />
              </Form.Item>
              <Form.Item name="price" label="Price" rules={[{ required: true }]}>
                <Input type="number" />
              </Form.Item>
              <Form.Item name="category" label="Category">
                <Input />
              </Form.Item>
              <Form.Item name="brand" label="Brand">
                <Input />
              </Form.Item>
            </Form>
          </Modal>
        </Content>
      </Layout>
    </Layout>
  );
}

export async function getStaticPaths() {
  const res = await fetch('https://dummyjson.com/products?limit=10');
  const data = await res.json();
  const paths = data.products.map((book) => ({
    params: { id: book.id.toString() },
  }));

  return { paths, fallback: true };
}

export async function getStaticProps({ params }) {
  const res = await fetch(`https://dummyjson.com/products/${params.id}`);
  const book = await res.json();

  return {
    props: {
      book,
    },
    revalidate: 60,
  };
}
