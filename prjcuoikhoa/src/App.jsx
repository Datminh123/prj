import React, { useState } from 'react';
import { Layout, Menu, Button, Avatar, Space, Typography } from 'antd';
import { AuthContext } from './context/AuthContext';
import { LoginForm } from './components/LoginForm';
import { RegisterForm } from './components/RegisterForm';
import { CandidateDashboard } from './components/CandidateDashboard';
import { EmployerDashboard } from './components/EmployerDashboard';
import { ApplicationManager } from './components/ApplicationManager'; // Import component mới
import { JobSearchPage } from './components/JobSearchPage';
import { CVLibrary } from './components/CVLibrary';
const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

function App() {
  const [user, setUser] = useState(null);
  const [activeMenu, setActiveMenu] = useState('1'); // Quản lý trạng thái menu
  const [collapsed, setCollapsed] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  // Logic đăng nhập/đăng xuất (giữ nguyên của bạn)
  const handleLogin = (values) => {
    setUser({ email: values.email, role: values.role });
  };

  const handleLogout = () => {
    setUser(null);
    setActiveMenu('1');
  };

  // Menu cho Ứng viên
  // Trong file App.jsx, cập nhật menu cho candidate
  const candidateMenuItems = [
    { key: '1', label: ' Dashboard' },
    { key: 'search', label: ' Tìm việc làm'},
    { key: 'cv_lib', label: ' Thư viện CV' }, // Thêm mục này
    { key: '2', label: ' Đơn ứng tuyển' },
  ];

// Cập nhật hàm render nội dung
const renderMainContent = () => {
  if (user.role === 'candidate') {
    switch (activeMenu) {
      case '1': return <CandidateDashboard />;
      case 'search': return <JobSearchPage />;
      case 'cv_lib': return <CVLibrary />; // Thêm case hiển thị trang CV
      case '2': return <ApplicationManager />;
      default: return <CandidateDashboard />;
    }
  }
  return <EmployerDashboard />;
};

  if (!user) {
    return showRegister ? 
      <RegisterForm onRegister={handleLogin} onBackToLogin={() => setShowRegister(false)} /> : 
      <LoginForm onLogin={handleLogin} onShowRegister={() => setShowRegister(true)} />;
  }

  return (
    <AuthContext.Provider value={{ user, handleLogout }}>
      <Layout style={{ minHeight: '100vh' }}>
        <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed}>
          <div style={{ height: 64, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 'bold' }}>
            {!collapsed ? '💼 Job Portal' : '💼'}
          </div>
          <Menu 
            theme="dark" 
            selectedKeys={[activeMenu]} 
            mode="inline" 
            items={user.role === 'candidate' ? candidateMenuItems : []} 
            onClick={({ key }) => setActiveMenu(key)}
          />
        </Sider>
        
        <Layout>
          <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <Title level={4} style={{ margin: 0 }}>
              {user.role === 'candidate' ? 'Trang ứng viên' : 'Trang nhà tuyển dụng'}
            </Title>
            <Space>
              <Avatar style={{ backgroundColor: '#1890ff' }}>{user.email.charAt(0).toUpperCase()}</Avatar>
              <Text>{user.email}</Text>
              <Button type="primary" danger onClick={handleLogout}>🚪 Đăng xuất</Button>
            </Space>
          </Header>
          
          <Content style={{ margin: '24px', background: '#f0f2f5' }}>
            <div style={{ padding: 24, minHeight: 360, background: '#fff', borderRadius: '8px' }}>
              {renderMainContent()}
            </div>
          </Content>
        </Layout>
      </Layout>
    </AuthContext.Provider>
  );
}

export default App;