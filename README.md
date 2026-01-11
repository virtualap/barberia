# Barbería Website - Houston, TX

A bilingual (Spanish/English) React website for a barbershop in Houston, Texas. The website features Spanish as the default language with an easy toggle to switch to English.

## Features

- **Bilingual Support**: Spanish (default) and English
- **Appointment Booking**: Interactive booking form for customers to schedule appointments
- **Responsive Design**: Works on all devices (mobile, tablet, desktop)
- **Modern UI**: Clean, professional design with smooth animations
- **Easy Navigation**: Smooth scrolling to different sections
- **Service Showcase**: Display of all barbershop services
- **Contact Information**: Location, hours, and phone number

## Tech Stack

- React 19.2
- Vite 7.2
- CSS3 with custom animations
- Context API for language management

## Development

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The development server will start at `http://localhost:5173`

## Deployment

### Deploy to GitHub

1. Initialize git repository:
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Create a new repository on GitHub

3. Push to GitHub:
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Deploy to Netlify

#### Option 1: Deploy from GitHub

1. Go to [Netlify](https://www.netlify.com/)
2. Click "Add new site" → "Import an existing project"
3. Select GitHub and authorize Netlify
4. Choose your repository
5. Build settings should auto-detect:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click "Deploy site"

#### Option 2: Deploy via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --prod
```

#### Option 3: Drag and Drop

1. Build the project: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag the `dist` folder to the upload area

## Project Structure

```
barbershop/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Navigation with language switcher
│   │   ├── Hero.jsx           # Hero section
│   │   ├── About.jsx          # About section
│   │   ├── Services.jsx       # Services showcase
│   │   ├── Contact.jsx        # Contact information
│   │   └── Footer.jsx         # Footer
│   ├── LanguageContext.jsx    # Language management
│   ├── translations.js        # Spanish/English translations
│   ├── App.jsx                # Main app component
│   └── main.jsx               # Entry point
├── index.html
├── package.json
├── netlify.toml               # Netlify configuration
└── vite.config.js
```

## Customization

### Update Business Information

Edit the translations in [src/translations.js](src/translations.js) to update:
- Business name
- Address and phone number
- Hours of operation
- Service names and descriptions

### Change Colors

The main brand color (gold: `#d4af37`) is used throughout. Search and replace this hex code in CSS files to change the theme color.

### Add Logo

Replace the placeholder in [src/components/Navbar.jsx](src/components/Navbar.jsx) with your actual logo image.

### Update Contact Phone

Update the phone number in [src/components/Contact.jsx](src/components/Contact.jsx):
```jsx
<a href="tel:+1234567890" className="phone-link">
  (123) 456-7890
</a>
```

### Configure Appointment Booking

The booking form currently logs data to the console. To integrate with a backend or email service:

1. **Email Integration**: Install a service like EmailJS or use a backend API
2. **Backend Integration**: Update the `handleSubmit` function in [src/components/BookingModal.jsx](src/components/BookingModal.jsx)
3. **Example with EmailJS**:
```jsx
// Install: npm install @emailjs/browser
import emailjs from '@emailjs/browser';

const handleSubmit = (e) => {
  e.preventDefault();

  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData, 'YOUR_PUBLIC_KEY')
    .then(() => {
      setIsSubmitted(true);
    })
    .catch((error) => {
      console.error('Booking failed:', error);
    });
};
```

## License

This project is open source and available for use.
