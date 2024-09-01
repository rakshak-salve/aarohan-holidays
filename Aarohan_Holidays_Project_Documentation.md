# Aarohan Holidays – Full Project Documentation

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Business Goals, Personas, Use Cases](#business-goals-personas-use-cases)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Setup & Installation](#setup--installation)
6. [Frontend (React) Guide](#frontend-react-guide)
7. [Backend (Django) Guide](#backend-django-guide)
8. [API Reference](#api-reference)
9. [Data Models](#data-models)
10. [Payment Integration (Razorpay)](#payment-integration-razorpay)
11. [Notifications (Email & WhatsApp)](#notifications-email--whatsapp)
12. [Media & Static Files](#media--static-files)
13. [Admin Panel](#admin-panel)
14. [Security & Environment Variables](#security--environment-variables)
15. [Deployment Guide](#deployment-guide)
16. [Extending the Project](#extending-the-project)
17. [Troubleshooting & FAQ](#troubleshooting--faq)
18. [Workflow Diagrams](#workflow-diagrams)
19. [Glossary](#glossary)
20. [Onboarding Checklist](#onboarding-checklist)
21. [Credits & License](#credits--license)

---

## 1. Project Overview
Aarohan Holidays is a full-stack travel and tour booking platform. It allows users to browse, search, and book travel packages, view galleries, submit custom tour requests, and contact the company. The platform supports online payments, automated notifications, and admin content management.

---

## 2. Business Goals, Personas, Use Cases
### Business Goals
- Provide a seamless online experience for booking travel packages.
- Automate payment, notification, and inquiry processes.
- Enable easy content and booking management for admins.

### User Personas
- **Traveler:** Wants to browse, search, and book tours easily.
- **Admin/Staff:** Manages packages, bookings, and content.
- **Marketing:** Needs analytics and newsletter management.

### Use Cases
- Browse and filter travel packages by location, category, or search.
- Book a package and pay online securely.
- Submit a custom tour request.
- Contact the company for inquiries.
- Admin manages all content and bookings via a web interface.

---

## 3. Technology Stack
| Layer      | Technology                | Version (Example) | Rationale/Alternatives           |
|------------|---------------------------|-------------------|----------------------------------|
| Frontend   | React                     | 18.x              | Modern SPA, fast, component-based|
|            | React Router              | 6.x               | Routing                          |
|            | React Query               | 5.x               | Data fetching/caching            |
|            | Tailwind CSS              | 3.x               | Utility-first CSS                |
|            | Razorpay JS SDK           | 2.x               | Payment integration              |
| Backend    | Django                    | 4.x               | Robust, batteries-included       |
|            | Django REST Framework     | 3.x               | API creation                     |
|            | SQLite                    | 3.x               | Simple dev DB, easy to swap      |
|            | Cloudinary                | API v1            | Media storage                    |
|            | Twilio                    | API v1            | WhatsApp/SMS notifications       |
|            | Razorpay Python SDK       | 1.x               | Payment integration              |
| Other      | Cities Light              | 3.x               | Location data                    |
|            | Gmail SMTP                | -                 | Email notifications              |

---

## 4. Project Structure
### Directory Tree
```
aarohan_holidays/
│
├── aarohan/                # Frontend (React)
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page-level components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── assects/        # Static images/assets
│   │   ├── App.js, index.js, ... # Main entry and config
│   │   └── tailwind.config.js  # Tailwind CSS config
│   ├── public/             # Static files (favicon, manifest, etc.)
│   ├── package.json        # Frontend dependencies
│   └── tailwind.config.js  # Tailwind CSS config
│
├── aarohan_backend/        # Backend (Django)
│   ├── aarohan_backend/    # Django project config
│   ├── api/                # API endpoints, serializers, Twilio
│   ├── backend/            # Core models, admin, middleware
│   ├── order/              # Payment/order models, Razorpay integration
│   ├── static/             # Static files for admin, etc.
│   ├── templates/          # Email templates
│   ├── requirements.txt    # Backend dependencies
│   └── manage.py           # Django management script
│
├── package.json, README.md # Root config/docs
└── ...
```

### Directory/Files Explained
- **aarohan/**: React frontend app
  - **src/components/**: Navbar, Footer, Cards, Forms, etc.
  - **src/pages/**: Home, Gallery, Packages, etc.
  - **src/hooks/**: Custom React hooks
  - **src/assects/**: Images and static assets
  - **src/localData.js**: Static data (contacts, socials, etc.)
  - **src/MyContext.js**: React Context for global state
  - **public/**: Static files (favicon, manifest, etc.)
- **aarohan_backend/**: Django backend
  - **aarohan_backend/**: Django project config (settings, urls, wsgi, asgi)
  - **api/**: API endpoints, serializers, Twilio integration
  - **backend/**: Core models, admin, middleware
  - **order/**: Payment/order models, Razorpay integration
  - **static/**: Static files for admin, etc.
  - **templates/**: Email templates
  - **requirements.txt**: Python dependencies
  - **manage.py**: Django management script

---

## 5. Setup & Installation
### Prerequisites
- Node.js (v16+ recommended)
- Python 3.8+
- pip
- virtualenv (recommended)
- SQLite (default) or your preferred DB
- Cloudinary, Twilio, Razorpay, Gmail accounts for integrations

### 1. Clone the Repository
```bash
git clone <repo-url>
cd aarohan_holidays
```

### 2. Backend Setup
```bash
cd aarohan_backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env      # Create and fill in your .env file
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
**.env Example & Explanations:**
| Variable                | Description                        |
|-------------------------|------------------------------------|
| SECRET_KEY              | Django secret key                  |
| DEBUG                   | Debug mode (True/False)            |
| RAZORPAY_KEY_ID         | Razorpay API key                   |
| RAZORPAY_KEY_SECRET     | Razorpay API secret                |
| TwilioSID               | Twilio account SID                 |
| TwilioAUTH              | Twilio auth token                  |
| TwilioPhoneNumber       | Twilio phone number                |
| PersonalNumber          | Admin/owner phone for alerts       |
| EMAIL_HOST_USER         | Gmail address for sending emails   |
| EMAIL_HOST_PASSWORD     | Gmail app password                 |

### 3. Frontend Setup
```bash
cd aarohan
npm install
npm start
```

### Troubleshooting
- If you see CORS errors, check backend CORS settings.
- If media/images do not load, check Cloudinary config.
- If payments fail, check Razorpay keys and network.

---

## 6. Frontend (React) Guide
### Component Hierarchy Diagram
```mermaid
graph TD;
  App --> Navbar
  App --> Footer
  App --> Pages
  Pages --> Home
  Pages --> Gallery
  Pages --> Packages
  Pages --> Search
  Pages --> PlanYourself
  Pages --> Contact
  Pages --> AboutUs
  Pages --> Sitemap
  Pages --> TermsAndConditions
  Pages --> PrivacyPolicy
  Pages --> Carrer
  Pages --> OurServices
  Pages --> PageNotFound
  Home --> Slider
  Home --> CategoryCard
  Home --> Testimonial
  Packages --> PakageCard
  Packages --> DestinationFilter
  ...
```

### Example: Adding a New Page
1. Create `src/pages/NewPage.jsx`:
```jsx
export default function NewPage() {
  return <div>New Page Content</div>;
}
```
2. Add a route in `App.js`:
```jsx
<Route path="/newpage" element={<NewPage />} />
```
3. Add a link in `Navbar.jsx` if needed.

### State Management & Data Fetching
- Use React Context for global state (e.g., navigation links).
- Use React Query for API calls:
```js
import { useQuery } from '@tanstack/react-query';
const { data, isLoading } = useQuery(['packages'], fetchPackages);
```

### Styling
- Use Tailwind utility classes in JSX.
- Add custom styles in `index.css` if needed.

---

## 7. Backend (Django) Guide
### Model Relationship Diagram
```mermaid
erDiagram
  package ||--o{ thubnails : has
  package }o--|| location : main_location
  package }o--o{ location : other_locations
  package }o--|| price : price
  package }o--|| pakage_duration : duration
  package }o--|| category : category
  order_details }o--|| package : pakage
  order_details }o--|| Transaction : transaction
  Gallary }o--|| location : photo_location
  TrekEvent }o--|| location : destination_location
  TrekEvent }o--o{ location : fromLocation
```

### Example: Adding a New API Endpoint
1. Add a view in `api/views.py`:
```python
@api_view(['GET'])
def get_new_feature(request):
    data = ...
    return Response(data)
```
2. Add a URL in `api/urls.py`:
```python
path('get_new_feature', views.get_new_feature),
```
3. Add a serializer if needed.

### Example: Customizing Admin
- Add image previews, import/export, or custom JS in `admin.py`.

---

## 8. API Reference
### Example: Get All Packages
**Request:**
```http
GET /api/getPakages
```
**Response:**
```json
[
  {
    "heading": "Manali Adventure",
    "slug": "manali-adventure",
    "main_location": { ... },
    "price": { ... },
    ...
  },
  ...
]
```

### Example: Book a Package
**Request:**
```http
POST /order/complete/
Content-Type: application/json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "pakage": 1,
  "transaction": { ... },
  ...
}
```
**Response:**
```json
{
  "status_code": 201,
  "message": "transaction created"
}
```

### Error Handling
- 400: Bad request (missing/invalid data)
- 404: Not found
- 500: Server error

---

## 9. Data Models
### ER Diagram
```mermaid
erDiagram
  category ||--o{ package : contains
  package ||--o{ thubnails : has
  package }o--|| location : main_location
  package }o--o{ location : other_locations
  package }o--|| price : price
  package }o--|| pakage_duration : duration
  order_details }o--|| package : pakage
  order_details }o--|| Transaction : transaction
  Gallary }o--|| location : photo_location
  TrekEvent }o--|| location : destination_location
  TrekEvent }o--o{ location : fromLocation
```

### Model Field Explanations
- **package**: heading, slug, main_location, other_locations, price, duration, category, tumbnails, visits, tour_type
- **order_details**: name, email, phone, comment, departure, pakage, number_of_guests, departure_location, transaction
- **Transaction**: payment_id, order_id, signature, amount, created_at
- ...

---

## 10. Payment Integration (Razorpay)
### Sequence Diagram
```mermaid
sequenceDiagram
  participant User
  participant React
  participant RazorpayJS
  participant Django
  participant RazorpayAPI
  User->>React: Clicks Book/Pay
  React->>RazorpayJS: Opens payment widget
  RazorpayJS->>RazorpayAPI: Creates order
  RazorpayAPI-->>RazorpayJS: Order ID
  RazorpayJS->>User: Payment UI
  User->>RazorpayJS: Completes payment
  RazorpayJS->>React: Payment success
  React->>Django: POST /order/complete/
  Django->>RazorpayAPI: Verifies payment
  Django->>DB: Save order/transaction
  Django->>Email/Twilio: Send notifications
  Django-->>React: Confirmation
```

### Sandbox/Testing Tips
- Use Razorpay test keys in `.env` for development.
- Test payments at https://razorpay.com/docs/payments/test-card-upi-details/

---

## 11. Notifications (Email & WhatsApp)
### Example Email Template
```
Subject: Booking Confirmation
Hi {{name}},
Your booking for {{package}} is confirmed!
...
```
### Example WhatsApp Message
```
Hi {{name}}, your booking for {{package}} is confirmed. For queries, contact us at ...
```
### Adding a New Notification
- Add logic in `api/views.py` or `order/api/api_razorpay.py`.
- Use Django's `send_mail` or Twilio's API.

---

## 12. Media & Static Files
- **Cloudinary**: Store images/media. Configure in `settings.py`.
- **Uploading**: Use Django admin or API endpoints.
- **Managing**: Use Cloudinary dashboard for advanced features.

---

## 13. Admin Panel
- **URL**: `/admin/`
- **Features**: Manage all models, import/export, image previews, custom JS for admin forms
- **Screenshots**: (Add screenshots here)
- **Customizations**: See `backend/admin.py` for image previews, import/export, etc.

---

## 14. Security & Environment Variables
### .env Variables
| Variable                | Description                        |
|-------------------------|------------------------------------|
| SECRET_KEY              | Django secret key                  |
| DEBUG                   | Debug mode (True/False)            |
| RAZORPAY_KEY_ID         | Razorpay API key                   |
| RAZORPAY_KEY_SECRET     | Razorpay API secret                |
| TwilioSID               | Twilio account SID                 |
| TwilioAUTH              | Twilio auth token                  |
| TwilioPhoneNumber       | Twilio phone number                |
| PersonalNumber          | Admin/owner phone for alerts       |
| EMAIL_HOST_USER         | Gmail address for sending emails   |
| EMAIL_HOST_PASSWORD     | Gmail app password                 |

### Security Best Practices
- Never commit `.env` to version control.
- Set `DEBUG=False` in production.
- Restrict `ALLOWED_HOSTS` and CORS in production.
- Use HTTPS for all production deployments.

---

## 15. Deployment Guide
### Backend (Django)
- Use Gunicorn/UWSGI + Nginx for production
- Example Nginx config:
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    location /static/ {
        alias /path/to/static/;
    }
    location /media/ {
        alias /path/to/media/;
    }
    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```
- Use a production database (e.g., PostgreSQL)
- Set up environment variables securely

### Frontend (React)
- Build with `npm run build`
- Serve static files via Nginx or a CDN

### Media
- Ensure Cloudinary credentials are set

### SSL
- Use HTTPS in production

### CI/CD Tips
- Use GitHub Actions, GitLab CI, or similar for automated testing and deployment.
- Example: Run tests, build, and deploy on push to main branch.

---

## 16. Extending the Project
- **Add new pages/components** in React
- **Add new models/APIs** in Django
- **Integrate more payment gateways** (extend `order/`)
- **Add analytics, SEO, or mobile app** (API is RESTful)
- **Improve security** (CORS, HTTPS, environment management)
- **Add mobile app**: Use React Native or Flutter, consume the same API.
- **Add analytics**: Integrate Google Analytics, Mixpanel, etc.

---

## 17. Troubleshooting & FAQ
- **App won't start?** Check `.env` and dependencies.
- **Payment not working?** Check Razorpay keys and network.
- **Emails not sending?** Check Gmail app password and less secure app settings.
- **Media not loading?** Check Cloudinary config.
- **CORS errors?** Adjust CORS settings in `settings.py`.
- **Database errors?** Run migrations and check DB config.
- **Static files not served?** Check Nginx/static config.

---

## 18. Workflow Diagrams
### General User Flow
```mermaid
flowchart TD
    A["User (Frontend)"] -- "API Request" --> B["Django REST API"]
    B -- "JSON Response" --> A
    A -- "Payment" --> C["Razorpay"]
    C -- "Payment Success" --> A
    A -- "Order Data" --> B
    B -- "Save to DB, Send Email/WhatsApp" --> D["Database/Email/Twilio"]
    D -- "Confirmation" --> A
```

### Booking Flow
```mermaid
sequenceDiagram
  participant User
  participant React
  participant Django
  participant Razorpay
  User->>React: Selects package, fills form
  React->>Razorpay: Initiates payment
  Razorpay-->>React: Payment success
  React->>Django: POST /order/complete/
  Django->>DB: Save order
  Django->>Email/Twilio: Send confirmation
  Django-->>React: Confirmation
```

### Admin Workflow
```mermaid
graph TD;
  Admin[Admin] -->|Login| AdminPanel[Admin Panel]
  AdminPanel -->|Manage| Packages
  AdminPanel -->|Manage| Orders
  AdminPanel -->|Manage| Gallery
  AdminPanel -->|Export/Import| Data
```

### Notification Workflow
```mermaid
graph TD;
  Event[Booking/Inquiry] -->|Trigger| Backend
  Backend -->|Send| Email
  Backend -->|Send| WhatsApp
  Backend -->|Log| Database
```

---

## 19. Glossary
- **SPA**: Single Page Application
- **API**: Application Programming Interface
- **CRUD**: Create, Read, Update, Delete
- **CORS**: Cross-Origin Resource Sharing
- **ER Diagram**: Entity-Relationship Diagram
- **CI/CD**: Continuous Integration/Continuous Deployment
- **JWT**: JSON Web Token (not used, but common in APIs)

---

## 20. Onboarding Checklist
- [ ] Clone the repo
- [ ] Set up Python virtualenv and install backend dependencies
- [ ] Set up Node.js and install frontend dependencies
- [ ] Create and fill in `.env` for backend
- [ ] Run migrations and create superuser
- [ ] Start backend and frontend servers
- [ ] Test API endpoints with Postman or curl
- [ ] Log in to Django admin and test content management
- [ ] Test booking and payment flow (use Razorpay sandbox)
- [ ] Review code style and commit guidelines

---

## 21. Credits & License
- **Developers**: [Your Team/Name]
- **License**: [Specify License, e.g., MIT]
- **Integrations**: Razorpay, Twilio, Cloudinary, Cities Light

---

# **End of Documentation** 