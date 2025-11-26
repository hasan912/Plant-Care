# GreenThumb - Plant Care Reminder

A beautiful, intelligent plant care companion app that helps you keep your plants healthy with automated reminders, health tracking, and smart suggestions.

## Features

🌿 **Plant Management**
- Add unlimited plants with species, watering frequency, and location
- Track plant health status (healthy, fair, needs-care)
- Mark plants as watered with one click
- Edit or delete plants anytime

💧 **Smart Reminders**
- Automated reminders based on watering frequency
- OR-based condition logic (water if frequency exceeded OR health is low)
- Reminder rule builder with visual condition editor
- Real-time reminder logs from Firebase Cloud Functions

📊 **Analytics Dashboard**
- Health distribution pie chart
- 7-day watering trend analysis
- Plant collection statistics
- Smart suggestions based on plant data
- Reminder activity breakdown by type

🔐 **Secure & Private**
- Firebase Authentication (email/password)
- End-to-end data encryption
- User-specific data isolation
- Row-level security

🚀 **Tech Stack**
- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Cloud Functions)
- **Design**: Soft Pop system with pastel greens and smooth interactions
- **Deployment**: Vercel

## Getting Started

### Prerequisites
- Node.js 18+
- Firebase account
- Vercel account (for deployment)

### Installation

1. Clone the repository
\`\`\`bash
git clone https://github.com/yourusername/greenthumb.git
cd greenthumb
\`\`\`

2. Install dependencies
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables
Create `.env.local`:
\`\`\`
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
\`\`\`

4. Run development server
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

\`\`\`
greenthumb/
├── app/                      # Next.js app directory
│   ├── dashboard/           # Dashboard home
│   ├── plants/              # Plant management
│   ├── stats/               # Analytics
│   ├── login/               # Authentication pages
│   └── signup/
├── components/              # Reusable components
│   ├── ui/                 # shadcn/ui components
│   ├── auth-context.tsx    # Auth provider
│   ├── plant-form.tsx      # Plant CRUD form
│   ├── plant-card.tsx      # Plant display card
│   ├── condition-builder.tsx # Reminder rule builder
│   ├── reminder-log.tsx    # Reminder history
│   └── stats-dashboard.tsx # Analytics dashboard
├── lib/                     # Utilities
│   ├── firebase.ts         # Firebase config
│   └── types.ts            # TypeScript interfaces
└── public/                  # Static assets
\`\`\`

## Usage

### Add a Plant
1. Click "Add Plant" button
2. Enter plant name, species, watering frequency
3. Save - plant appears in your grid

### Set Reminders
1. Click on plant
2. Go to "Reminders" tab
3. Create rule with OR/AND conditions
4. System will trigger reminders automatically

### View Stats
1. Click "Statistics" in navigation
2. See health distribution and trends
3. Get smart suggestions

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for step-by-step deployment guide.

Quick deploy to Vercel:
\`\`\`bash
vercel
\`\`\`

## Architecture

### Client → Firebase Flow
1. User signs up/logs in → Firebase Auth
2. App creates/updates plants → Firestore
3. User sets reminder rules → Firestore collection
4. Real-time listeners on reminders collection

### Firebase Cloud Functions Flow
1. Scheduled function runs every 6 hours
2. Checks all plants' watering conditions
3. Evaluates OR-based conditions
4. Creates reminder documents in Firestore
5. App displays reminders via real-time listener

## Firestore Schema

**plants** collection:
- userId, name, species, waterFrequency
- lastWatered, nextWaterDate, healthStatus

**reminders** collection:
- plantId, userId, type, condition
- triggeredAt, read, createdAt

**conditionRules** collection:
- plantId, userId, name, conditions
- conditionLogic, reminderType

## Security

- Firebase Authentication required for all routes
- Row-level security on Firestore
- Only users can access their own data
- No sensitive data stored client-side

## Performance

- Next.js image optimization
- Firestore caching & indexes
- Real-time listeners only on active pages
- Cloud Functions for background processing

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Support

For issues and feature requests, please open an issue on GitHub.

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Photo upload for plants
- [ ] Community plant tips
- [ ] Plant swap marketplace
- [ ] SMS/push notifications
- [ ] Plant identification with AI
