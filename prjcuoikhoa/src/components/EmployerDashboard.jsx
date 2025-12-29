import React, { useState } from 'react';
import { Card, Table, Button, Tag, Space, Modal, Row, Col, Statistic, Input, Select, InputNumber } from 'antd';
import { useAuth } from '../hooks/useAuth';
import { useApplications } from '../hooks/useApplications';

const { Option } = Select;

// Dữ liệu mẫu jobs (hardcoded) - giống với CandidateDashboard
const MOCK_JOBS = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'Tech Corp',
    city: 'Hà Nội',
    salary: '20-30 triệu',
    industry: 'IT',
    experienceYears: 3,
    type: 'Full-time',
    level: 'Senior',
    description: 'Phát triển ứng dụng web với React, Vue.js',
    requirements: 'Thành thạo React, TypeScript, 3+ năm kinh nghiệm',
    status: 'active',
    postedDate: '2024-01-15',
    postedBy: 'employer@example.com'
  },
  {
    id: '2',
    title: 'Marketing Manager',
    company: 'Digital Agency',
    city: 'TP.HCM',
    salary: '25-35 triệu',
    industry: 'Marketing',
    experienceYears: 5,
    type: 'Full-time',
    level: 'Middle',
    description: 'Quản lý chiến dịch marketing, phát triển thương hiệu',
    requirements: 'Kinh nghiệm marketing digital, quản lý team',
    status: 'active',
    postedDate: '2024-01-14',
    postedBy: 'employer@example.com'
  },
  {
    id: '3',
    title: 'Backend Developer',
    company: 'Startup XYZ',
    city: 'Đà Nẵng',
    salary: '15-25 triệu',
    industry: 'IT',
    experienceYears: 2,
    type: 'Full-time',
    level: 'Junior',
    description: 'Phát triển API, xây dựng hệ thống backend',
    requirements: 'Node.js, MongoDB, REST API',
    status: 'active',
    postedDate: '2024-01-13',
    postedBy: 'employer@example.com'
  },
  {
    id: '4',
    title: 'UX/UI Designer',
    company: 'Creative Studio',
    city: 'Hà Nội',
    salary: '18-28 triệu',
    industry: 'Design',
    experienceYears: 3,
    type: 'Full-time',
    level: 'Middle',
    description: 'Thiết kế giao diện, trải nghiệm người dùng',
    requirements: 'Figma, Adobe XD, Portfolio mạnh',
    status: 'active',
    postedDate: '2024-01-12',
    postedBy: 'employer@example.com'
  },
  {
    id: '5',
    title: 'Data Analyst',
    company: 'Finance Group',
    city: 'TP.HCM',
    salary: '20-30 triệu',
    industry: 'Finance',
    experienceYears: 2,
    type: 'Full-time',
    level: 'Middle',
    description: 'Phân tích dữ liệu, tạo báo cáo insights',
    requirements: 'SQL, Python, Power BI, Excel nâng cao',
    status: 'active',
    postedDate: '2024-01-11',
    postedBy: 'employer@example.com'
  }
];

export const EmployerDashboard = () => {
  const { applications, updateApplicationStatus } = useApplications();
  const { user } = useAuth();
  const [modalVisible, setModalVisible] = useState(false);
  const [jobs, setJobs] = useState(MOCK_JOBS);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    city: '',
    salary: '',
    type: '',
    level: '',
    industry: '',
    experienceYears: 0,
    description: '',
    requirements: ''
  });

  const myJobs = jobs.filter(job => job.postedBy === user.email);
  const myApplications = applications.filter(app => 
    myJobs.some(job => job.id === app.jobId)
  );

  const handleCreateJob = () => {
    const { title, company, city, salary, type, level, industry, description, requirements } = formData;
    
    if (!title || !company || !city || !salary || !type || !level || !industry || !description || !requirements) {
      Modal.warning({ content: 'Vui lòng điền đầy đủ thông tin!' });
      return;
    }

    // Thêm job mới vào state local
    const newJob = {
      id: String(Date.now()),
      ...formData,
      status: 'active',
      postedDate: new Date().toISOString().split('T')[0],
      postedBy: user.email
    };

    setJobs([...jobs, newJob]);
    setModalVisible(false);
    setFormData({
      title: '',
      company: '',
      city: '',
      salary: '',
      type: '',
      level: '',
      industry: '',
      experienceYears: 0,
      description: '',
      requirements: ''
    });
    Modal.success({ content: 'Đăng tin tuyển dụng thành công!' });
  };

  const handleDeleteJob = (id) => {
    Modal.confirm({
      title: 'Xác nhận xóa',
      content: 'Bạn có chắc chắn muốn xóa tin tuyển dụng này?',
      onOk: () => {
        setJobs(jobs.filter(job => job.id !== id));
        Modal.success({ content: 'Đã xóa tin tuyển dụng!' });
      }
    });
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const jobColumns = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title'
    },
    {
      title: 'Ngành nghề',
      dataIndex: 'industry',
      key: 'industry',
      render: (industry) => <Tag color="purple">{industry}</Tag>
    },
    {
      title: 'Địa điểm',
      dataIndex: 'city',
      key: 'city',
      render: (city) => <Tag color="blue">{city}</Tag>
    },
    {
      title: 'Mức lương',
      dataIndex: 'salary',
      key: 'salary'
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'active' ? 'green' : 'red'}>
          {status === 'active' ? 'Đang tuyển' : 'Đã đóng'}
        </Tag>
      )
    },
    {
      title: 'Ngày đăng',
      dataIndex: 'postedDate',
      key: 'postedDate'
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button type="link">Sửa</Button>
          <Button type="link" danger onClick={() => handleDeleteJob(record.id)}>
            Xóa
          </Button>
        </Space>
      )
    }
  ];

  const applicationColumns = [
    {
      title: 'Ứng viên',
      dataIndex: 'candidateName',
      key: 'candidateName'
    },
    {
      title: 'Email',
      dataIndex: 'candidateEmail',
      key: 'candidateEmail'
    },
    {
      title: 'Công việc',
      key: 'job',
      render: (_, record) => {
        const job = jobs.find(j => j.id === record.jobId);
        return job ? job.title : record.jobTitle || 'N/A';
      }
    },
    {
      title: 'Ngày ứng tuyển',
      dataIndex: 'appliedDate',
      key: 'appliedDate'
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const colors = {
          pending: 'orange',
          accepted: 'green',
          rejected: 'red'
        };
        const labels = {
          pending: 'Chờ duyệt',
          accepted: 'Chấp nhận',
          rejected: 'Từ chối'
        };
        return <Tag color={colors[status]}>{labels[status]}</Tag>;
      }
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button 
            type="primary" 
            size="small"
            onClick={() => updateApplicationStatus(record.id, 'accepted')}
            disabled={record.status !== 'pending'}
          >
            Chấp nhận
          </Button>
          <Button 
            danger 
            size="small"
            onClick={() => updateApplicationStatus(record.id, 'rejected')}
            disabled={record.status !== 'pending'}
          >
            Từ chối
          </Button>
        </Space>
      )
    }
  ];

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}>
          <Card>
            <Statistic 
              title="Tin tuyển dụng" 
              value={myJobs.length} 
              prefix="💼"
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic 
              title="Ứng viên" 
              value={myApplications.length} 
              prefix="👤"
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic 
              title="Chờ duyệt" 
              value={myApplications.filter(a => a.status === 'pending').length} 
              prefix="📄"
            />
          </Card>
        </Col>
      </Row>

      <Card 
        title="Tin tuyển dụng của tôi" 
        extra={
          <Button 
            type="primary"
            onClick={() => setModalVisible(true)}
          >
            ➕ Đăng tin tuyển dụng
          </Button>
        }
        style={{ marginBottom: 24 }}
      >
        <Table 
          columns={jobColumns} 
          dataSource={myJobs} 
          rowKey="id"
          pagination={{ pageSize: 5 }}
        />
      </Card>

      <Card title="Danh sách ứng viên">
        <Table 
          columns={applicationColumns} 
          dataSource={myApplications} 
          rowKey="id"
          pagination={{ pageSize: 5 }}
        />
      </Card>

      <Modal
        title="Đăng tin tuyển dụng mới"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={handleCreateJob}
        okText="Đăng tin"
        cancelText="Hủy"
        width={700}
      >
        <div style={{ marginBottom: 16 }}>
          <div style={{ marginBottom: 8 }}>Tiêu đề công việc *</div>
          <Input 
            placeholder="Ví dụ: Senior Frontend Developer"
            value={formData.title}
            onChange={(e) => updateFormData('title', e.target.value)}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ marginBottom: 8 }}>Công ty *</div>
          <Input 
            placeholder="Tên công ty"
            value={formData.company}
            onChange={(e) => updateFormData('company', e.target.value)}
          />
        </div>

        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8 }}>Thành phố *</div>
              <Select 
                placeholder="Chọn thành phố"
                style={{ width: '100%' }}
                value={formData.city || undefined}
                onChange={(value) => updateFormData('city', value)}
              >
                <Option value="Hà Nội">Hà Nội</Option>
                <Option value="TP.HCM">TP. Hồ Chí Minh</Option>
                <Option value="Đà Nẵng">Đà Nẵng</Option>
                <Option value="Hải Phòng">Hải Phòng</Option>
                <Option value="Cần Thơ">Cần Thơ</Option>
              </Select>
            </div>
          </Col>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8 }}>Ngành nghề *</div>
              <Select 
                placeholder="Chọn ngành nghề"
                style={{ width: '100%' }}
                value={formData.industry || undefined}
                onChange={(value) => updateFormData('industry', value)}
              >
                <Option value="IT">Công nghệ thông tin</Option>
                <Option value="Marketing">Marketing</Option>
                <Option value="Finance">Tài chính</Option>
                <Option value="Sales">Kinh doanh</Option>
                <Option value="Education">Giáo dục</Option>
                <Option value="Healthcare">Y tế</Option>
                <Option value="Design">Thiết kế</Option>
              </Select>
            </div>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8 }}>Mức lương *</div>
              <Input 
                placeholder="Ví dụ: 15-25 triệu"
                value={formData.salary}
                onChange={(e) => updateFormData('salary', e.target.value)}
              />
            </div>
          </Col>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8 }}>Năm kinh nghiệm *</div>
              <Space.Compact style={{ width: '100%' }}>
                <InputNumber 
                  min={0}
                  max={20}
                  placeholder="Số năm"
                  style={{ width: '100%' }}
                  value={formData.experienceYears}
                  onChange={(value) => updateFormData('experienceYears', value || 0)}
                />
                <Button disabled>năm</Button>
              </Space.Compact>
            </div>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8 }}>Loại hình *</div>
              <Select 
                placeholder="Chọn loại hình"
                style={{ width: '100%' }}
                value={formData.type || undefined}
                onChange={(value) => updateFormData('type', value)}
              >
                <Option value="Full-time">Full-time</Option>
                <Option value="Part-time">Part-time</Option>
                <Option value="Remote">Remote</Option>
              </Select>
            </div>
          </Col>
          <Col span={12}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8 }}>Cấp bậc *</div>
              <Select 
                placeholder="Chọn cấp bậc"
                style={{ width: '100%' }}
                value={formData.level || undefined}
                onChange={(value) => updateFormData('level', value)}
              >
                <Option value="Junior">Junior</Option>
                <Option value="Middle">Middle</Option>
                <Option value="Senior">Senior</Option>
              </Select>
            </div>
          </Col>
        </Row>

        <div style={{ marginBottom: 16 }}>
          <div style={{ marginBottom: 8 }}>Mô tả công việc *</div>
          <Input.TextArea 
            rows={4} 
            placeholder="Mô tả chi tiết về công việc..."
            value={formData.description}
            onChange={(e) => updateFormData('description', e.target.value)}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ marginBottom: 8 }}>Yêu cầu *</div>
          <Input.TextArea 
            rows={3} 
            placeholder="Yêu cầu về kỹ năng, kinh nghiệm..."
            value={formData.requirements}
            onChange={(e) => updateFormData('requirements', e.target.value)}
          />
        </div>
      </Modal>
    </div>
  );
};