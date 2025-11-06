# WebChat

Ứng dụng chat trực tuyến được xây dựng với Node.js và Next.js, hỗ trợ chat 1-1, nhóm chat, kết bạn và chia sẻ bài viết.

## ✨ Tính năng

- 🔐 **Xác thực người dùng**: Đăng ký, đăng nhập, đăng xuất với JWT
- 💬 **Chat 1-1**: Nhắn tin trực tiếp giữa các người dùng
- 👥 **Nhóm chat**: Tạo và quản lý nhóm chat với nhiều thành viên
- 👫 **Kết bạn**: Gửi và chấp nhận lời mời kết bạn
- 📝 **Đăng bài**: Chia sẻ bài viết và bình luận
- 🚫 **Chặn người dùng**: Chặn người dùng không mong muốn
- 🟢 **Trạng thái online**: Hiển thị trạng thái online/offline của người dùng
- ⚡ **Redis caching**: Tối ưu hiệu suất với Redis

## 🛠️ Công nghệ sử dụng

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (với Mongoose)
- **Redis** - Caching và session management
- **JWT** - Xác thực người dùng
- **bcrypt** - Mã hóa mật khẩu

### Frontend
- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React 19** - UI library

## 📋 Yêu cầu hệ thống

- Node.js >= 18.x
- MongoDB >= 6.x
- Redis >= 7.x
- npm hoặc yarn

## 🚀 Cài đặt

### 1. Clone repository

```bash
git clone <repository-url>
cd WebChat
```

### 2. Cài đặt dependencies cho Backend

```bash
cd backend
npm install
```

### 3. Cài đặt dependencies cho Frontend

```bash
cd ../frontend
npm install
```


## 🏃 Chạy ứng dụng

### Chạy Backend

```bash
cd backend
npm run dev
```

Server sẽ chạy tại `http://localhost:5000`

### Chạy Frontend

```bash
cd frontend
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:3000`

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Vui lòng tạo issue hoặc pull request.

