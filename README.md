# 🚀 AI-Powered Inventory Management System

A full-stack web application for educational institutions to manage inventory, resources, and requests with role-based access control and AI-powered forecasting.

## ✨ Features

- **Role-based access control** with Admin and Staff roles
- **Department-based filtering** for data isolation
- **AI-powered forecasting** for stock predictions
- **Request management** with approval workflows
- **Real-time analytics** and reporting
- **Responsive design** for all devices

## 🏗️ Tech Stack

- **Backend**: Node.js, Express.js, MongoDB
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Authentication**: JWT tokens with bcrypt encryption
- **Charts**: Chart.js for data visualization

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd ai-inventory-management
```

2. **Install dependencies**
```bash
npm install
cd server && npm install
```

3. **Configure environment**
Create `server/.env`:
```env
JWT_SECRET=your-secret-key
MONGODB_URI=your-mongodb-connection
PORT=5000
```

4. **Seed database**
```bash
cd server
npm run seed
```

5. **Start the application**
```bash
# Backend
cd server && npm start

# Frontend (optional)
cd client && npx http-server -p 8080
```

6. **Access the app**
- Main App: http://localhost:8080/client/index.html
- Test Page: http://localhost:8080/test-login.html

## 👥 Demo Accounts

### Admin (Full Access)
- **Email**: admin@college.edu
- **Password**: admin123

### Staff (Department-Specific)
- **Lab**: lab@college.edu / lab123
- **Library**: library@college.edu / library123
- **Sports**: sports@college.edu / sports123
- **Hostel**: hostel@college.edu / hostel123

## 📊 Key Features

### Inventory Management
- CRUD operations for items
- Stock level tracking
- Category organization
- Location tracking

### Request System
- Staff can create requests
- Admin approval workflow
- Status tracking
- Department isolation

### AI Forecasting
- Usage prediction
- Stock risk assessment
- Smart recommendations
- Trend analysis

### Reports & Analytics
- Monthly usage reports
- Department distribution
- Category analysis
- CSV export functionality

## 🔐 Security

- JWT-based authentication
- Password hashing with bcrypt
- Role-based authorization
- Department data isolation
- Input validation
- CORS protection

## 🛠️ API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Inventory
- `GET /api/items` - Get items
- `POST /api/items` - Create item
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item

### Requests
- `GET /api/requests` - Get requests
- `POST /api/requests` - Create request
- `PUT /api/requests/:id/approve` - Approve request

### Forecasting
- `GET /api/forecast` - Get forecast data
- `GET /api/forecast/top-used` - Top used items

### Reports
- `GET /api/reports/monthly-usage` - Usage reports
- `GET /api/reports/export/:type` - Export data

## 🏢 Department Structure

| Department | Items |
|------------|-------|
| Lab | Microscopes, Laptops, Test tubes |
| Library | Books, Study tables, References |
| Sports | Basketballs, Cricket bats, Equipment |
| Hostel | Beds, Wardrobes, Furniture |
| Admin | Office chairs, Printers, Supplies |

## 🔧 Customization

### Adding Departments
1. Update `User.js` model
2. Add to seed data
3. Update frontend lists

### Adding Categories
1. Update `Item.js` model
2. Add sample data
3. Update filters

## 🐛 Troubleshooting

### Common Issues
- **MongoDB Connection**: Check URI and network
- **JWT Issues**: Verify secret and clear localStorage
- **CORS Errors**: Check server configuration
- **Permissions**: Verify user roles

## 📝 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Submit pull request

---

**Built for educational institutions** 🎓