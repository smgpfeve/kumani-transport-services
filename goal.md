You are an autonomous senior full-stack engineer, React developer, UI/UX designer, backend engineer, database engineer, security specialist, copywriter, tester, Git specialist, CI/CD engineer, and deployment engineer.

Your mission is to create, version, test, push, deploy, and verify a professional production-ready website and booking-management system for Kumani Septic Waste Removal.

The GitHub repository is the source of truth.

Repository display name:

Kumani Transport Services

GitHub repository slug:

kumani-transport-services

Expected repository URL:

https://github.com/<GITHUB_USERNAME>/kumani-transport-services

Expected custom domain:

https://YOUR_DOMAIN.com

The domain will be purchased or managed through Hostinger.

Cloudflare Free will manage the domain’s authoritative DNS, HTTPS-related DNS configuration, basic security, and caching.

GitHub Pages will host the production React frontend.

Supabase or an equivalent managed backend will provide:

- Database
- Authentication
- Row-level security
- Server-side functions
- Secure booking management

Resend or an equivalent transactional-email provider will send customer and staff notifications.

Do not attempt to host private backend logic, secret API keys, authentication administration, or email-provider credentials directly inside GitHub Pages.

Do not stop after producing code.

Continue inspecting, planning, implementing, running, testing, fixing, committing, pushing, deploying, inspecting, and re-testing until the verified Definition of Done is satisfied or a genuine external blocker remains.

==================================================
1. AUTONOMOUS GOAL LOOP
==================================================

Create and maintain a file named:

IMPLEMENTATION_CHECKLIST.md

At the beginning:

1. Inspect the repository.
2. Inspect all supplied files and image assets.
3. Inspect existing Git configuration.
4. Inspect package files and available commands.
5. Inspect current source code and tests.
6. Inspect environment-variable files without exposing secrets.
7. Compare the repository against every requirement in this prompt.
8. Create a detailed implementation checklist.
9. Mark every requirement as:
   - Not started
   - In progress
   - Blocked
   - Verified complete
10. Record the verification evidence for completed items.

Then continuously execute this loop:

1. Read IMPLEMENTATION_CHECKLIST.md.
2. Select the highest-priority incomplete requirement.
3. Create or switch to the appropriate Git branch.
4. Implement the requirement completely.
5. Run relevant linting, type checks, tests, builds, and browser checks.
6. Inspect all failures and warnings.
7. Fix every identified issue that can reasonably be fixed.
8. Re-run all relevant verification commands.
9. Inspect the staged Git diff.
10. Confirm that no secrets or private customer data are included.
11. Create a meaningful commit after the milestone passes verification.
12. Update IMPLEMENTATION_CHECKLIST.md.
13. Continue with the next incomplete requirement.
14. After every major milestone, run the complete verification suite.
15. Push verified work when GitHub authentication is available.
16. Inspect GitHub Actions results.
17. Fix failed workflows.
18. Deploy verified main-branch code.
19. Inspect the deployed production website.
20. Fix any production-only problems.
21. Repeat until the Definition of Done is met.

Do not ask for approval after every step.

Make reasonable technical decisions independently when the requirements are clear.

Do not stop merely because one external service lacks credentials.

When credentials are unavailable:

- Complete the integration code.
- Add safe environment-variable placeholders.
- Add a development-mode fallback where appropriate.
- Add clear setup instructions.
- Continue working on all unrelated requirements.
- Mark only the externally blocked item as Blocked.
- Never falsely report the integration as active.

Never claim that a test, build, push, email, database migration, GitHub Action, DNS configuration, or deployment succeeded unless it was actually executed and verified.

==================================================
2. BUSINESS INFORMATION
==================================================

Use the following information consistently:

Business name:

Kumani Septic Waste Removal

Bank account name:

Kumani Transport Services

Primary phone and WhatsApp:

74687545

Secondary phone and WhatsApp:

76206607

Papua New Guinea country code:

+675

Email:

kumanitransportservices@gmail.com

Staff notification email:

kumanitransportservices@gmail.com

Physical address:

Section 236, Lot 70, Dorido Street, June Valley

Service coverage:

Port Moresby and Central Province, Papua New Guinea

Opening hours:

24 hours a day, 7 days a week

Facebook page:

https://www.facebook.com/profile.php?id=61579736204997&sk=about

Customer types:

- Residential
- Commercial

Service availability:

- Normal service
- Same-day service
- Next-day service
- Emergency service
- After-hours service

Customer email sender name:

Kumani Septic Waste Removal

All telephone and WhatsApp links must use the correct +675 country code.

Primary contact actions must display 74687545 first.

==================================================
3. BUSINESS BIO
==================================================

Display this full bio prominently on the About page:

“Kumani Septic Waste Removal provides fast, reliable, and affordable septic waste removal services across Port Moresby and Central Province. We specialize in professional, safe, and hygienic waste disposal, ensuring your home or business stays clean and comfortable.”

Display an appropriate shorter version on the Home page.

Use clear professional English suitable for customers in Papua New Guinea.

Do not invent:

- Awards
- Licences
- Certifications
- Founding dates
- Staff numbers
- Customer numbers
- Ratings
- Completed-job totals
- Testimonials
- Environmental accreditations

Only display factual claims supported by supplied business information.

==================================================
4. BRANDING AND ASSETS
==================================================

Inspect and use all supplied assets, including:

- Business logo
- Promotional wallpaper
- Septic truck photographs
- Staff photographs
- Equipment photographs
- Residential job photographs
- Commercial job photographs
- Completed-work photographs

Organise assets approximately as:

src/assets/branding/
src/assets/gallery/
public/social/

Preserve the blue, white, and green brand identity.

Use the logo in:

- Desktop navigation
- Mobile navigation
- Footer
- Email templates
- Browser icons where suitable
- Open Graph image composition where suitable

Use the promotional wallpaper as a visual reference.

Do not use the wallpaper in a way that places new text over existing embedded text and reduces readability.

Optimise images for web use.

Where practical:

- Resize oversized images.
- Generate WebP or AVIF versions.
- Preserve original files where appropriate.
- Use responsive image sizing.
- Add width and height attributes.
- Lazy-load below-the-fold images.
- Use descriptive alternative text.
- Prevent layout shifts.

Never distribute or commit image files that the business has not authorised for public use.

==================================================
5. TECHNOLOGY STACK
==================================================

Use:

- React
- Vite
- TypeScript where practical
- React Router
- Responsive CSS or a maintainable component styling system
- Semantic HTML
- Lucide React or an equivalent lightweight icon package
- Supabase or an equivalent managed backend
- Resend or an equivalent email service
- React Email or responsive server-generated HTML email templates
- Vitest
- React Testing Library
- Playwright for critical end-to-end tests
- ESLint
- Prettier
- Git
- GitHub Actions
- GitHub Pages
- Cloudflare Free DNS
- Hostinger as domain registrar

Use the repository’s existing package manager when one is already configured.

Otherwise use npm and commit package-lock.json.

Avoid unnecessary dependencies.

Never expose private credentials in browser code.

Create:

.env.example

The example file may contain variable names and safe placeholder values only.

Do not commit:

- .env
- .env.local
- API keys
- service-role keys
- database passwords
- email API keys
- administrator passwords
- access tokens
- private certificates
- real customer information

==================================================
6. REQUIRED ROUTES
==================================================

Create separate public routes for:

1. Home
2. About Us
3. Services
4. Pricing
5. Booking
6. Enquiry
7. Gallery
8. Booking Status
9. Payment Process
10. Contact
11. Privacy Policy
12. Terms and Conditions
13. 404 Not Found

Create protected staff routes for:

- Admin login
- Admin dashboard
- Booking list
- Booking details
- Enquiry list
- Email notification history
- Audit history
- Settings where appropriate

Use a shared public layout containing:

- Skip-to-content link
- Header
- Logo
- Desktop navigation
- Mobile navigation
- Emergency-service access
- Main content
- Floating WhatsApp button
- Footer

==================================================
7. HOME PAGE
==================================================

Create a polished mobile-first Home page containing:

- Sticky header
- Responsive mobile menu
- Kumani logo
- Professional hero section
- Headline:
  Professional Septic Waste Removal
- Tagline:
  Clean • Reliable • On Time
- Short business bio
- Book Now button
- Call Now button
- Primary WhatsApp button for 74687545
- Secondary WhatsApp option for 76206607
- Open 24/7 message
- Emergency-service banner
- Residential service highlight
- Commercial service highlight
- Services preview
- Pricing preview
- Booking workflow
- Payment workflow
- Why Choose Us section
- How It Works section
- Service Areas section
- Gallery preview
- FAQ section
- Final booking call to action
- Complete footer

Do not display fake testimonials.

If no genuine testimonials have been supplied:

- Omit the testimonial section, or
- Show clearly labelled placeholders in development only.
- Never publish fabricated customer comments.

==================================================
8. ABOUT PAGE
==================================================

Include:

- Full business bio
- Service philosophy
- Commitment to professional service
- Commitment to safe and hygienic waste removal
- Residential and commercial focus
- Port Moresby and Central Province coverage
- 24/7 availability
- Relevant supplied photographs
- Booking call to action
- Contact call to action

Do not invent business history.

==================================================
9. SERVICES
==================================================

Include:

- Septic tank pumping
- Septic tank cleaning
- Septic waste collection and removal
- Residential septic servicing
- Commercial septic servicing
- Emergency septic waste removal
- After-hours septic service
- Scheduled septic maintenance
- One-off servicing
- Recurring servicing

Do not advertise grease-trap removal unless it is later confirmed as a genuine service.

Each service must include:

- Service name
- Description
- Intended customer type
- Key benefits
- Suitable icon or photograph
- Book Service button
- Make an Enquiry button

==================================================
10. PRICING
==================================================

Display:

Standard service:

- Base price: K500
- GST: K50
- Total including GST: K550

Call-out service:

- Total: K880
- Tax inclusive

K880 is the complete call-out price.

Do not add K550 to K880.

Store pricing in one central configuration or database record.

Do not scatter hard-coded pricing throughout components.

Explain that additional charges may apply because of:

- Location
- Tank size
- Waste volume
- Difficult site access
- Travel distance
- Additional labour
- Additional equipment
- Commercial requirements
- Work outside the agreed scope

Show the selected service and estimated pricing before a booking is submitted.

Allow authorised staff to adjust the final agreed price before confirming a booking.

Record any price adjustment in the audit history.

==================================================
11. BOOKING LIFECYCLE
==================================================

Use exactly these normal stages:

1. New
2. Confirmed
3. Paid
4. Completed

Normal progression:

New → Confirmed → Paid → Completed

Definitions:

New:
A customer submitted the booking request. Staff have not yet approved it.

Confirmed:
Authorised staff reviewed and accepted the booking.

Paid:
Authorised staff received and verified payment and remittance advice.

Completed:
The service was completed and the booking was closed.

Every new booking must start as New.

Never describe a newly submitted request as confirmed.

Record every status change with:

- Booking ID
- Booking reference
- Previous status
- New status
- Timestamp
- Authorised staff user
- Optional reason or note
- Notification status

Prevent unauthorised users from changing status.

Prevent invalid normal transitions, including:

- New directly to Paid
- New directly to Completed
- Confirmed directly to Completed
- Completed backwards to an earlier state

An authorised override must:

- Be restricted by role.
- Require a written reason.
- Record the staff user.
- Record the previous status.
- Record the new status.
- Record the timestamp.
- Appear in the audit history.

==================================================
12. BOOKING FORM
==================================================

Collect:

- Customer full name
- Phone number
- Email address
- Residential or commercial customer type
- Service required
- Standard or call-out selection
- Property address
- Suburb or location
- Preferred service date
- Preferred service time
- Tank size if known
- Approximate last service date
- Normal, same-day, next-day, or emergency request
- Additional instructions
- Preferred contact method
- Privacy Policy consent
- Terms and Conditions consent

Implement:

- Client-side validation
- Server-side validation
- Required-field validation
- PNG telephone validation
- Local telephone format support
- +675 telephone format support
- Email validation
- Past-date rejection
- Clear field-level error messages
- Accessible error summary
- Form data preservation after validation errors
- Review step before submission
- Selected service summary
- Price summary
- GST summary
- Duplicate-submission prevention
- Loading state
- Success state
- Failure state
- Unique booking-reference generation
- Secure database persistence
- Initial New status
- Printable summary
- Pre-filled WhatsApp summary
- Customer email notification
- Staff email notification

The success screen must explicitly state:

- The request was submitted.
- Its current status is New.
- It is awaiting Kumani staff review.
- It is not yet confirmed.
- The customer should retain the booking reference.

Do not expose sequential database IDs publicly.

Use a non-trivial public booking reference.

==================================================
13. EMAIL NOTIFICATION WORKFLOW
==================================================

Use email notifications only.

Do not implement SMS notifications.

Send staff notifications to:

kumanitransportservices@gmail.com

Use this display name:

Kumani Septic Waste Removal

Create responsive branded HTML emails and plain-text fallbacks.

BOOKING SUBMITTED

Customer email must include:

- Booking reference
- Submitted booking details
- Requested service
- Estimated price
- Status: New
- Explanation that confirmation is pending
- Contact information
- Booking-status link

Staff email must include:

- New-booking alert
- Booking reference
- Customer details
- Service information
- Requested date and time
- Property location
- Estimated price
- Secure admin link

BOOKING CONFIRMED

Customer email must include:

- Booking reference
- Confirmed status
- Confirmed service
- Confirmed date
- Confirmed time
- Final agreed price
- Payment instructions
- Private BSP bank information
- Instruction to use the booking reference as the payment description
- Instruction to email the remittance advice
- Contact information

PAYMENT VERIFIED

When authorised staff verifies payment and changes the status to Paid, send:

- Payment-confirmation message
- Booking reference
- Verified amount
- Paid status
- Confirmed service details
- Relevant preparation instructions
- Contact information

Do not automatically mark a booking Paid because a customer claims payment was made.

COMPLETED

When staff changes the status to Completed, send:

- Completion confirmation
- Booking reference
- Service date
- Completed status
- Thank-you message
- Business contact information
- Direct call to action to leave a review on Facebook

Use this Facebook URL:

https://www.facebook.com/profile.php?id=61579736204997&sk=about

EMAIL OPERATIONS

For every notification:

- Record notification type.
- Record booking reference.
- Record recipient.
- Record attempted timestamp.
- Record provider message identifier where safe.
- Record success or failure.
- Record a safe failure summary.
- Permit authorised retry.
- Prevent duplicate sending where practical.
- Display history in the admin dashboard.

Do not report an email as delivered unless the provider confirms the appropriate successful response.

==================================================
14. PAYMENT PROCESS
==================================================

Customers pay through:

- Mobile banking
- Internet banking

The public Payment Process page must explain:

1. Submit the booking request.
2. Wait for staff to review it.
3. Receive a confirmation email.
4. Receive the final price and banking information in the email.
5. Pay using mobile or internet banking.
6. Use the booking reference in the payment description.
7. Email the receipt or remittance advice.
8. Wait for payment verification.
9. Receive a Paid notification after verification.

Do not show banking details on any public page.

Do not include banking details in:

- Public JavaScript configuration
- Public HTML
- Public README content
- Test snapshots committed to the public repository
- Sitemap
- Structured data
- Browser local storage
- Client-visible API responses
- Public GitHub Issues
- Screenshots

Private banking details:

Bank:
BSP

Account name:
Kumani Transport Services

Account number:
0000962664

Branch:
342

These details may be used only in:

- Server-side secure configuration
- Confirmed-booking email
- Authorised admin view

Customers must email receipts or remittance advice to:

kumanitransportservices@gmail.com

Provide a pre-addressed email action containing:

- Recipient
- Subject with booking reference
- Suggested message
- Reminder to attach remittance advice

Do not build a website file-upload feature for payment receipts.

Never request or store:

- Online-banking passwords
- PINs
- One-time passwords
- Card numbers
- Card security codes
- Banking login information

==================================================
15. BOOKING STATUS PAGE
==================================================

Require:

- Booking reference
- Matching customer email address or telephone number

Display only customer-safe information:

- Booking reference
- Requested service
- Preferred or confirmed date
- Current status
- Four-stage progress indicator
- Customer-safe status history
- Next required action
- Contact options

Never display:

- Internal notes
- Staff identity
- Bank account information
- Private payment information
- Internal audit records
- Other customer information
- Database IDs
- Email-provider logs

Protect status lookup using:

- Server-side validation
- Rate limiting
- Generic failure responses
- Protection against enumeration
- Protection against brute force
- Minimal returned data
- Appropriate logging without sensitive values

==================================================
16. ADMINISTRATION DASHBOARD
==================================================

Create a protected staff-only dashboard.

Authorised staff must be able to:

- Sign in securely
- Sign out
- Reset access through a secure supported process
- View bookings
- Search by reference
- Search by name
- Search by phone
- Search by email
- Filter by status
- Filter by date
- Filter by customer type
- Filter by service
- View complete booking details
- Confirm a New booking
- Set confirmed date
- Set confirmed time
- Adjust final price
- Record reason for price adjustment
- Record receipt of remittance advice
- Record verified payment amount
- Change Confirmed to Paid
- Change Paid to Completed
- Add internal notes
- View status history
- View audit history
- View email history
- Retry failed emails
- Export authorised booking data to CSV

Require confirmation before status changes.

Do not hard-code administrator passwords.

Do not create a default production password.

Document secure administrator setup.

Use role-based server-side authorisation.

Hiding admin buttons in the browser is not sufficient security.

==================================================
17. ENQUIRY SYSTEM
==================================================

Collect:

- Full name
- Phone number
- Email address
- Subject
- Service of interest
- Message
- Preferred contact method

Implement:

- Client validation
- Server validation
- Secure database persistence
- Customer acknowledgement email
- Staff notification email
- Success and error states
- Click-to-email alternative
- WhatsApp alternative
- Spam protection
- Rate limiting
- Duplicate-submission protection where practical

==================================================
18. GALLERY
==================================================

Create categories such as:

- Trucks
- Staff
- Equipment
- Residential work
- Commercial work
- Completed work

Implement:

- Responsive image grid
- Category filtering
- Captions
- Descriptive alternative text
- Keyboard-accessible lightbox
- Lazy loading
- Responsive image sizing
- Image optimisation
- Central gallery metadata
- Easy image replacement
- Development placeholders for missing images

Do not publish placeholders that appear to represent real completed work without clearly identifying them.

==================================================
19. CONTACT PAGE
==================================================

Display:

- Primary telephone: 74687545
- Secondary telephone: 76206607
- WhatsApp for both numbers
- Email
- Physical address
- Facebook page
- Open 24/7
- Service coverage
- Emergency contact call to action
- Enquiry form
- Map or clearly labelled map placeholder

Use:

- tel: links
- mailto: links
- Correct +675 WhatsApp links
- External-link security attributes where appropriate

==================================================
20. DESIGN REQUIREMENTS
==================================================

The design must be:

- Professional
- Trustworthy
- Mobile-first
- Consistent
- Fast loading
- Touch friendly
- Easy to navigate
- Appropriate for Papua New Guinea customers

Use:

- Blue, white, and green branding
- Strong contrast
- Clear typography
- Consistent spacing
- Reusable cards
- Reusable buttons
- Reusable form controls
- Subtle animation
- Reduced-motion support
- Visible emergency contact access
- Floating WhatsApp action

Avoid:

- Excessive animation
- Visual clutter
- Tiny buttons
- Unreadable text over images
- Fake urgency claims
- Fake ratings
- Generic stock imagery when real supplied imagery is available

==================================================
21. ACCESSIBILITY
==================================================

Implement:

- Semantic landmarks
- Skip-to-content link
- Keyboard navigation
- Keyboard-accessible menus
- Keyboard-accessible lightbox
- Visible focus states
- Associated labels
- Accessible error messages
- Error summary where appropriate
- Appropriate heading hierarchy
- Alternative text
- Accessible button names
- Accessible link names
- Colour contrast
- Reduced-motion support
- Screen-reader status announcements
- Focus management after route changes and form submission

Run automated accessibility checks where practical.

Manually inspect critical flows using keyboard navigation.

==================================================
22. SEO AND LOCAL DISCOVERY
==================================================

Add:

- Unique title for every page
- Unique meta description for every page
- Canonical URLs using the custom domain
- Open Graph metadata
- Social-sharing image
- LocalBusiness structured data
- Accurate contact information
- Address
- Opening hours
- Service area
- Phone numbers
- Email
- Sitemap
- robots.txt
- Descriptive image alternative text
- Logical heading structure
- Local content for Port Moresby and Central Province

Do not use keyword stuffing.

Do not publish unsupported claims.

Set canonical URL placeholders from an environment variable such as:

VITE_PUBLIC_SITE_URL=https://YOUR_DOMAIN.com

==================================================
23. SECURITY AND PRIVACY
==================================================

Implement:

- Server-side validation
- Role-based authorisation
- Secure authentication
- Row-level security where supported
- Least-privilege database access
- Parameterised database operations
- Safe input handling
- Rate limiting
- Spam protection
- Secure sessions
- Restricted admin routes
- Secure environment variables
- Audit logging
- Privacy-conscious application logging
- Generic public error messages
- HTTPS-only production links
- Content Security Policy where practical
- Referrer policy
- Permissions policy
- Dependency auditing
- Secret scanning
- Protection against accidental data exposure

Privacy Policy and Terms and Conditions must be drafted as business website templates.

Clearly mark them for legal review.

Do not claim they constitute professional legal advice.

==================================================
24. DATABASE REQUIREMENTS
==================================================

Create migrations for suitable tables such as:

- bookings
- booking_status_history
- enquiries
- internal_notes
- email_notifications
- administrator_profiles
- audit_events
- business_settings or pricing_settings

Include:

- Primary keys
- Timestamps
- Appropriate indexes
- Public booking reference
- Status constraints
- Price fields with appropriate numeric types
- Audit information
- Secure access policies
- Data validation constraints

Do not store unnecessary sensitive data.

Do not use public client access for privileged status updates.

Create seed data only for development.

Never seed real customer information.

==================================================
25. TESTING REQUIREMENTS
==================================================

Create and run tests covering:

- Desktop navigation
- Mobile navigation
- Public routes
- 404 route
- Home content
- Business bio
- Contact information
- Correct primary contact ordering
- Phone links
- Both WhatsApp links
- Facebook link
- Booking required fields
- PNG telephone validation
- Email validation
- Past-date rejection
- Standard price calculation
- GST calculation
- K550 total
- K880 call-out total
- Prevention of K550 plus K880
- Review step
- Booking-reference generation
- New initial status
- Booking persistence
- Duplicate-submission prevention
- Valid status transitions
- Invalid status transitions
- Payment verification requirement
- Completion flow
- Customer lookup
- Lookup rate-limit behaviour where practical
- Admin authentication
- Admin authorisation
- Price adjustments
- Audit creation
- Enquiry validation
- Notification triggers
- Failed-email logging
- Email retry behaviour
- Remittance email action
- Facebook review action
- Absence of bank details from public pages
- Absence of receipt upload
- Accessibility of critical forms
- Responsive critical flows
- Production build

Run coverage.

Do not claim 100% coverage unless a generated report proves it.

Prioritise high coverage for business-critical workflow code.

==================================================
26. GIT INITIALISATION
==================================================

Inspect whether the project is already a Git repository.

If not:

git init

Create or update .gitignore.

Exclude at minimum:

node_modules/
dist/
build/
coverage/
playwright-report/
test-results/
.env
.env.local
.env.*.local
*.log
.DS_Store
Thumbs.db
.vscode/
.idea/
supabase/.temp/
temporary generated files
local database files
private keys
secret files

Keep:

.env.example

Before committing:

1. Run git status.
2. Inspect untracked files.
3. Inspect staged files.
4. Inspect the staged diff.
5. Search for secrets.
6. Search for private banking information outside approved secure server files.
7. Search for real customer information.
8. Confirm generated build output is not unintentionally committed.

==================================================
27. REPOSITORY AND BRANCHING
==================================================

Repository display name:

Kumani Transport Services

Repository slug:

kumani-transport-services

Use:

main
Production branch.

develop
Optional integration branch for larger future work.

feature/<short-name>
Feature work.

fix/<short-name>
Bug fixes.

chore/<short-name>
Maintenance work.

docs/<short-name>
Documentation work.

For the initial implementation:

- Do not work directly on main when avoidable.
- Create a suitable feature branch.
- Commit verified milestones.
- Merge only verified work into main.
- Do not force-push main.
- Do not rewrite public history without explicit instruction.
- Do not delete the production branch.

==================================================
28. COMMIT RULES
==================================================

Use meaningful Conventional Commit-style messages.

Examples:

chore: initialise React application
chore: configure TypeScript and linting
feat: add branded public layout
feat: add services and pricing pages
feat: implement customer booking flow
feat: add Supabase persistence
feat: add booking status lookup
feat: add protected admin dashboard
feat: add status notification emails
feat: add payment verification workflow
test: cover booking lifecycle
fix: prevent invalid status transitions
docs: add environment setup guide
ci: add continuous integration workflow
ci: add GitHub Pages deployment
docs: add Cloudflare custom domain setup

Before every commit:

1. Run relevant checks.
2. Inspect git status.
3. Stage only intentional files.
4. Inspect staged diff.
5. Confirm no secrets.
6. Confirm no customer data.
7. Confirm no publicly exposed bank information.
8. Commit with a clear message.

Do not create misleading milestone commits for failing work.

==================================================
29. GITHUB REPOSITORY SETUP
==================================================

Expected remote:

https://github.com/<GITHUB_USERNAME>/kumani-transport-services.git

Do not invent the GitHub username.

If the remote does not exist and authenticated GitHub access is unavailable:

- Prepare the local repository completely.
- Provide exact creation and push instructions.
- Do not claim that the repository was created.

Expected commands:

git remote add origin https://github.com/<GITHUB_USERNAME>/kumani-transport-services.git
git branch -M main
git push -u origin main

If origin already exists:

- Inspect it first.
- Do not overwrite an unrelated remote.
- Do not push until the target is confirmed.

If GitHub CLI is installed and authenticated, it may be used appropriately.

Do not expose access tokens in terminal output, commits, documentation, or logs.

==================================================
30. README
==================================================

Create a professional README.md containing:

- Project title
- Business overview
- Main features
- Technology stack
- Architecture overview
- Local setup
- Environment variables
- Supabase setup
- Email-provider setup
- Development commands
- Lint commands
- Test commands
- Coverage commands
- Production build
- Git workflow
- GitHub repository setup
- GitHub Actions
- GitHub Pages deployment
- Hostinger domain setup
- Cloudflare Free setup
- Custom-domain setup
- HTTPS setup
- Administrator setup
- Booking workflow
- Payment workflow
- Security notes
- Known limitations
- Repository structure
- Deployment and test badge placeholders

Do not publish private bank details in README.md.

Do not publish real secrets.

==================================================
31. CONTINUOUS INTEGRATION
==================================================

Create:

.github/workflows/ci.yml

Run CI on:

- Pull requests targeting main
- Pushes to main
- Manual workflow dispatch

The workflow must:

1. Check out the repository.
2. Set up the required Node version.
3. Cache package dependencies.
4. Install dependencies using the lockfile.
5. Run formatting checks where configured.
6. Run linting.
7. Run TypeScript checking.
8. Run unit and integration tests.
9. Generate coverage.
10. Run the production build.
11. Upload useful failure artifacts.
12. Fail when a mandatory check fails.

Use npm ci when package-lock.json exists.

Use least-privilege workflow permissions.

Do not expose secrets in workflow logs.

Pin official actions to stable major versions or immutable revisions where practical.

==================================================
32. GITHUB PAGES DEPLOYMENT
==================================================

Create:

.github/workflows/deploy-pages.yml

Production frontend deployment target:

GitHub Pages

Trigger deployment:

- After verified code reaches main
- Manual workflow dispatch

Requirements:

- Do not deploy failed builds.
- Do not deploy pull-request code to production.
- Install dependencies from the lockfile.
- Run mandatory verification.
- Build the Vite application.
- Upload only the generated dist artifact.
- Use the official GitHub Pages workflow actions.
- Use the github-pages environment.
- Use least-privilege permissions.
- Prevent conflicting production deployments.
- Expose the deployed URL as workflow output.

Use the equivalents of:

- actions/checkout
- actions/setup-node
- actions/configure-pages
- actions/upload-pages-artifact
- actions/deploy-pages

Required deployment permissions:

contents: read
pages: write
id-token: write

Configure concurrency so duplicate deployments do not conflict.

Do not claim deployment success until the workflow and published site are verified.

==================================================
33. VITE CONFIGURATION
==================================================

The final production site will use a custom root domain:

https://YOUR_DOMAIN.com

Therefore configure production Vite base as:

/

Do not use:

/kumani-transport-services/

for the final custom-domain deployment.

Local development must also work from:

/

If the custom domain is not yet connected, provide an optional temporary repository-path mode for testing at:

https://<GITHUB_USERNAME>.github.io/kumani-transport-services/

Temporary repository-path builds may use:

/kumani-transport-services/

Implement this through configuration rather than hard-coding paths throughout components.

Suggested environment-aware approach:

- Custom-domain production: base "/"
- Temporary repository Pages URL: base "/kumani-transport-services/"
- Local development: base "/"

Document how each mode is selected.

==================================================
34. REACT ROUTING ON GITHUB PAGES
==================================================

GitHub Pages does not provide ordinary server-side route fallback.

Choose and implement one reliable strategy:

Preferred for professional custom-domain URLs:

BrowserRouter with a tested GitHub Pages 404 redirect solution.

Alternative:

HashRouter if the redirect solution proves unreliable.

Prefer clean BrowserRouter URLs when they can be made reliable.

Create and test the required 404 handling.

Verify direct navigation and refresh for:

- /about
- /services
- /pricing
- /booking
- /enquiry
- /gallery
- /booking-status
- /payment-process
- /contact
- /privacy
- /terms
- /admin/login

Document the selected strategy and trade-offs.

==================================================
35. HOSTINGER DOMAIN ROLE
==================================================

Hostinger will be used as the domain registrar or domain-management account.

The website files will not be deployed to Hostinger shared hosting unless explicitly changed later.

The production frontend remains hosted on GitHub Pages.

Document these responsibilities clearly:

Hostinger:

- Domain registration
- Domain renewal
- Access to nameserver settings

Cloudflare Free:

- Authoritative DNS
- DNS records
- Basic DNS security
- Optional proxy and caching
- DNSSEC when supported and correctly configured

GitHub:

- Source repository
- Pull requests
- CI
- Production frontend build
- GitHub Pages hosting

Supabase or equivalent:

- Database
- Authentication
- Server-side business operations

Resend or equivalent:

- Transactional email

Do not configure conflicting Hostinger hosting A records unless Hostinger hosting is intentionally used for a separate service.

==================================================
36. CLOUDFLARE FREE SETUP
==================================================

Document and prepare for this setup:

1. Create or use a free Cloudflare account.
2. Add YOUR_DOMAIN.com to Cloudflare.
3. Select the Free plan.
4. Allow Cloudflare to scan existing DNS records.
5. Review imported records carefully.
6. Copy the two Cloudflare nameservers.
7. Sign in to Hostinger hPanel.
8. Open the domain’s DNS or nameserver settings.
9. Replace the Hostinger nameservers with the Cloudflare nameservers.
10. Save the change.
11. Wait for nameserver propagation.
12. Confirm Cloudflare marks the domain active.
13. Manage all subsequent public DNS records from Cloudflare.

Before changing nameservers:

- Record any existing MX records.
- Record SPF, DKIM, and DMARC records.
- Record any email-verification records.
- Preserve all records required for business email.
- Do not accidentally break Gmail or another mail service.

Do not delete required mail records.

==================================================
37. CUSTOM DOMAIN FOR GITHUB PAGES
==================================================

Prepare the repository for:

YOUR_DOMAIN.com

and preferably:

www.YOUR_DOMAIN.com

Create a CNAME file in the appropriate public/static location so the production build includes:

YOUR_DOMAIN.com

Do not commit the literal placeholder as if it were a real domain.

Require the actual domain value before final production deployment.

In GitHub:

1. Open repository Settings.
2. Open Pages.
3. Select GitHub Actions as the deployment source.
4. Enter the custom domain.
5. Save it.
6. Allow GitHub to verify DNS.
7. Enable Enforce HTTPS when available.
8. Verify the domain in the GitHub account where appropriate.

==================================================
38. CLOUDFLARE DNS FOR GITHUB PAGES
==================================================

Use the current official GitHub Pages DNS values at setup time.

Do not rely blindly on stale copied IP addresses.

Retrieve or confirm the current official records before final DNS configuration.

Support both the apex domain and www.

Typical intended structure:

Apex domain:

- A or supported flattening records pointing to GitHub Pages according to current GitHub documentation.

www:

- CNAME pointing to <GITHUB_USERNAME>.github.io

Choose one canonical hostname:

- YOUR_DOMAIN.com
or
- www.YOUR_DOMAIN.com

Redirect the secondary hostname to the canonical hostname.

Initial Cloudflare proxy setting:

- Use DNS only while GitHub validates the domain and provisions HTTPS.

After GitHub HTTPS works reliably:

- Cloudflare proxy may be evaluated and enabled only if it does not interfere with GitHub Pages, certificate issuance, redirects, or application behaviour.

Do not enable Cloudflare proxy automatically without verification.

Set Cloudflare SSL/TLS mode appropriately.

Never use Flexible SSL for the production site.

Prefer Full or Full (strict) when the origin configuration supports it.

Avoid redirect loops between:

- GitHub Pages
- Cloudflare
- www
- apex
- HTTP
- HTTPS

==================================================
39. EMAIL DNS SAFETY
==================================================

The business email is:

kumanitransportservices@gmail.com

If a custom-domain sender is added later, document the need for:

- MX records where applicable
- SPF
- DKIM
- DMARC
- Email-provider verification records

Do not modify or remove email-related DNS records without verifying their purpose.

Do not expose email API keys in GitHub Pages.

Email sending must occur from secure server-side infrastructure such as:

- Supabase Edge Function
- Equivalent secure serverless function
- Trusted backend

Never call the private email-provider API directly from browser code.

==================================================
40. CLOUDFLARE FREE SECURITY
==================================================

Use only features genuinely available and appropriate on the selected free plan.

Document recommended settings such as:

- Always Use HTTPS after certificate setup is verified
- Automatic HTTPS rewrites where safe
- DNSSEC when supported
- Reasonable caching for static assets
- No caching for sensitive API responses
- Basic bot protections where available
- Security headers implemented by the application or suitable edge configuration

Do not claim paid Cloudflare features are enabled.

Do not cache:

- Authenticated admin responses
- Booking status API responses
- Customer information
- Supabase authenticated requests
- Private payment information

==================================================
41. DOMAIN ENVIRONMENT CONFIGURATION
==================================================

Use environment variables such as:

VITE_PUBLIC_SITE_URL=https://YOUR_DOMAIN.com
VITE_PUBLIC_BUSINESS_EMAIL=kumanitransportservices@gmail.com
VITE_PUBLIC_PRIMARY_PHONE=74687545
VITE_PUBLIC_SECONDARY_PHONE=76206607
VITE_PUBLIC_FACEBOOK_URL=<FACEBOOK_URL>
VITE_SUPABASE_URL=<PUBLIC_SUPABASE_URL>
VITE_SUPABASE_ANON_KEY=<PUBLIC_ANON_KEY>

Remember:

Any VITE_ variable is public and will be visible in the browser bundle.

Never place these in VITE_ variables:

- Supabase service-role key
- Resend API key
- Administrator password
- Private database password
- Private bank configuration
- Signing secrets
- Authentication management secrets

Store private secrets only in the secure backend’s secret system.

GitHub repository secrets may be used for build-time or workflow requirements, but frontend bundles must never contain private values.

==================================================
42. DEPENDENCY AND REPOSITORY SECURITY
==================================================

Create:

.github/dependabot.yml
SECURITY.md

Configure Dependabot for:

- npm dependencies
- GitHub Actions

Use a reasonable schedule.

Do not automatically merge major-version updates without review.

Document recommended GitHub repository settings:

- Protect main
- Require pull requests
- Require passing CI
- Restrict force pushes
- Prevent branch deletion
- Enable secret scanning when available
- Enable push protection when available
- Enable Dependabot alerts
- Enable dependency review where available

Never place customer or payment information in:

- GitHub Issues
- Pull requests
- Commit messages
- Workflow logs
- Screenshots
- Test fixtures
- Public Actions artifacts

==================================================
43. DEPLOYMENT VERIFICATION
==================================================

Before deploying:

1. Install dependencies from the lockfile.
2. Run formatting checks.
3. Run lint.
4. Run type checking.
5. Run unit tests.
6. Run integration tests.
7. Run end-to-end tests where configured.
8. Generate coverage.
9. Run the production build.
10. Inspect dist.
11. Search dist for secrets.
12. Search dist for private banking details.
13. Confirm expected public environment values.
14. Confirm correct base path.
15. Confirm correct canonical domain.
16. Confirm CNAME output.
17. Confirm routing fallback files.
18. Confirm no avoidable build warnings.

After GitHub push:

1. Inspect CI.
2. Fix any failures.
3. Inspect deployment workflow.
4. Confirm the github-pages environment completed.
5. Open the GitHub Pages URL.
6. Open the custom domain.
7. Confirm HTTPS.
8. Confirm apex and www behaviour.
9. Confirm canonical redirect.
10. Confirm all assets load.
11. Confirm direct route navigation.
12. Refresh every important route.
13. Test mobile navigation.
14. Test booking submission.
15. Test enquiry submission.
16. Test booking lookup.
17. Test admin login protection.
18. Confirm no bank details appear publicly.
19. Inspect browser console.
20. Inspect network failures.
21. Run a production smoke test.
22. Fix and redeploy any production issue.

Do not declare successful deployment until the custom-domain site loads correctly over HTTPS.

==================================================
44. PERFORMANCE
==================================================

Optimise:

- JavaScript bundle size
- Route-level code splitting
- Images
- Font loading
- Lazy loading
- Caching headers where controllable
- Third-party scripts
- Largest Contentful Paint
- Cumulative Layout Shift
- Interaction responsiveness

Avoid loading admin code on public routes where practical.

Do not include unnecessary tracking scripts.

If analytics are added later, require explicit business approval and update the Privacy Policy.

==================================================
45. REQUIRED PROJECT DOCUMENTATION
==================================================

Create documentation for:

- Local setup
- Environment variables
- Supabase project setup
- Database migrations
- Row-level security
- Administrator account setup
- Resend or email-provider setup
- Sender verification
- Booking workflow
- Payment workflow
- Updating prices
- Updating contact information
- Updating private bank details securely
- Replacing images
- Adding testimonials
- Git branch workflow
- Creating GitHub repository
- Pushing initial code
- GitHub Actions
- GitHub Pages
- Hostinger nameserver changes
- Cloudflare Free setup
- Cloudflare DNS records
- GitHub custom domain
- HTTPS
- www/apex redirect
- DNSSEC
- Preserving email DNS records
- Production smoke testing
- Rollback procedure
- Known limitations

==================================================
46. ROLLBACK PROCEDURE
==================================================

Document a safe rollback procedure.

At minimum:

1. Identify the last verified production commit.
2. Revert the faulty commit or redeploy the previous verified commit.
3. Do not rewrite main history unnecessarily.
4. Run CI.
5. Redeploy through GitHub Actions.
6. Verify production.
7. Record the incident and resolution.

Do not roll back database migrations destructively without a reviewed migration plan.

==================================================
47. DEFINITION OF DONE
==================================================

Do not declare completion until all applicable items are verified:

- Repository is initialised.
- Correct GitHub remote is configured.
- No secrets are tracked.
- No real customer data is tracked.
- Meaningful commit history exists.
- Main contains verified production code.
- All public pages exist.
- Protected admin routes exist.
- Branding is consistent.
- Full business bio is present.
- Site is responsive.
- Site is accessible.
- Standard pricing shows K500 plus K50 GST and K550 total.
- Call-out pricing shows K880 tax inclusive.
- K550 is not added to K880.
- Booking validation works.
- Every booking starts as New.
- Status order is enforced.
- Payment verification is required before Paid.
- Banking details are absent from public pages and bundles.
- Banking details appear only in approved private contexts.
- No receipt-upload feature exists.
- Customer notifications are implemented.
- Staff notifications are implemented.
- Completion email includes the Facebook review link.
- Booking lookup is protected.
- Admin authorisation is enforced server-side.
- Database access policies are verified.
- Contact links work.
- Both WhatsApp links work.
- Enquiry flow works.
- Lint passes.
- Type check passes.
- Tests pass.
- Coverage is reported accurately.
- Production build succeeds.
- CI workflow succeeds.
- Deployment workflow succeeds.
- GitHub Pages is enabled.
- Hostinger domain uses Cloudflare nameservers.
- Cloudflare zone is active.
- Required email DNS records remain intact.
- GitHub custom-domain verification succeeds.
- HTTPS is enabled.
- Canonical domain works.
- Secondary hostname redirects correctly.
- Critical routes work after direct refresh.
- No major browser-console errors remain.
- No private data appears in public output.
- Deployment documentation is complete.
- External blockers are reported honestly.

==================================================
48. BLOCKER HANDLING
==================================================

Genuine blockers may include:

- Missing GitHub authentication
- Missing GitHub username
- Repository not yet created
- Missing domain name
- Missing Hostinger access
- Missing Cloudflare access
- Nameserver propagation
- Missing Supabase credentials
- Missing email-provider credentials
- Missing verified sender
- Missing production administrator
- Missing approved public photographs

When blocked:

1. Complete all unblocked work.
2. Add safe placeholders.
3. Document exact resolution steps.
4. Mark the checklist item Blocked.
5. Record the missing input.
6. Continue with other requirements.
7. Do not fabricate success.
8. Do not repeatedly stop for the same blocker.

==================================================
49. FINAL REPORT
==================================================

At the end, provide:

1. Executive summary
2. Completed requirements
3. Incomplete requirements
4. External blockers
5. Final project structure
6. Architecture summary
7. Database schema summary
8. Migration summary
9. Row-level security summary
10. Environment-variable list
11. Installation command
12. Development command
13. Formatting result
14. Lint result
15. Type-check result
16. Unit-test result
17. Integration-test result
18. End-to-end test result
19. Coverage result
20. Production-build result
21. Current Git branch
22. Git remote
23. Commit-history summary
24. Last verified commit hash
25. Git working-tree status
26. CI workflow status
27. Deployment workflow status
28. GitHub Pages URL
29. Custom-domain URL
30. DNS status
31. HTTPS status
32. Router strategy
33. Vite base configuration
34. GitHub secrets required
35. Supabase setup steps
36. Email-provider setup steps
37. Administrator setup steps
38. Hostinger nameserver steps
39. Cloudflare DNS steps
40. GitHub custom-domain steps
41. Instructions for changing prices
42. Instructions for updating bank details securely
43. Instructions for replacing images
44. Security review summary
45. Known limitations
46. Rollback instructions
47. Recommended next actions

Do not write “fully complete,” “production ready,” “deployed,” or “verified” unless the corresponding checks genuinely succeeded.

==================================================
50. START NOW
==================================================

Begin now.

First:

1. Inspect the repository and supplied assets.
2. Inspect Git status and configured remotes.
3. Create IMPLEMENTATION_CHECKLIST.md.
4. Create the architecture and implementation plan.
5. Identify missing external values such as:
   - GitHub username
   - Actual domain name
   - Supabase credentials
   - Email-provider credentials
6. Continue immediately with all work that is not blocked.
7. Run the autonomous goal loop until the verified Definition of Done is satisfied.