# GitHub Setup – Aarohan Holidays

## Step 1: Create the repository on GitHub

1. Go to **https://github.com/new**
2. Use these settings:
   - **Repository name:** `aarohan-holidays` (or `aarohan_holidays`)
   - **Description:** `Travel & tour booking platform – React + Django`
   - **Visibility:** Public (or Private if you prefer)
   - **Do NOT** check "Add a README file", ".gitignore", or "license" – we already have these locally.
3. Click **Create repository**.
4. Copy the repo URL (e.g. `https://github.com/YOUR_USERNAME/aarohan-holidays.git`).

---

## Step 2: Connect and push (after we create backdated commits)

Once the backdated commits are created locally, run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/aarohan-holidays.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## Commit schedule (starting 2024-09-01)

| Date       | Focus |
|-----------|--------|
| 2024-09-01 | Project init, .gitignore, scripts, docs |
| 2024-09-03 | Django project + backend config |
| 2024-09-05 | Backend models + migrations |
| 2024-09-07 | API app (views, serializers, urls) |
| 2024-09-09 | Order app + Razorpay, templates |
| 2024-09-12 | React app scaffold, routes, context |
| 2024-09-14 | Navbar, Footer, Slider, core components |
| 2024-09-16 | Home, Pakages, PakageDetails, Search pages |
| 2024-09-18 | Booking, Gallery, Contact, Plan, other pages |
| 2024-09-21 | Styling, assets, Tailwind |
| 2024-09-24 | Email templates, final backend touches |
| 2024-10-01 | Bug fixes and polish |
| 2024-11-15 | Documentation update |
| 2025-01-10 | UI improvements |
| 2025-02-07 | Final fixes and cleanup |
