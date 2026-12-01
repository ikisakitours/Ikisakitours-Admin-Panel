# Ikisaki Tours — Admin Panel Operations Manual

> [!NOTE]
> This is the official operational handbook for **Ikisaki Tours** administrators (`www.ikisakitours.com`).  
> An interactive, searchable version of this guide with live checklists and 1-click JSON template downloads is also available directly inside the dashboard at **`/manual`** (via **Sidebar → Help & Guide → Admin Manual Guide**).

---

## Table of Contents

- [1. System Requirements & Navigation](#1-system-requirements--navigation)
  - [1.1 Operational Reference ID Schema](#operational-reference-id-schema)
  - [1.2 Silent Auto-Save & Crash-Resilient Draft Recovery Guide (All Forms)](#12-silent-auto-save--crash-resilient-draft-recovery-guide-all-forms)
  - [1.3 Real-Time Form Status Tracker & Multilingual Assistant (All Forms)](#13-real-time-form-status-tracker--multilingual-assistant-all-forms)
- [2. Dashboard & Platform Analytics (`/dashboard`)](#2-dashboard--platform-analytics-dashboard)
- [3. Bookings, Services & PDF Itinerary Studio (`/tours`, `/tourservices`, `/itinerary-editor`)](#3-bookings-services--pdf-itinerary-studio-tours-tourservices-itinerary-editor)
  - [3.1 Fixed Tour Bookings (`/tours`)](#fixed-tour-bookings-tours)
  - [3.2 Tour Services Inquiries (`/tourservices`)](#tour-services-tourservices)
  - [3.3 PDF Itinerary Studio & Word Hub (`/itinerary-editor`)](#33-pdf-itinerary-studio--word-hub-itinerary-editor)
- [4. Creating & Managing Tour Packages (`/addpackage`, `/managepackages`)](#4-creating--managing-tour-packages-addpackage-managepackages)
  - [4.1 Multilingual Switcher (`EN` / `JA` / `+`)](#41-multilingual-switcher-en--ja--)
  - [4.2 Fast Creation with JSON Import](#42-fast-creation-with-json-import)
  - [4.3 Titles, Gold Highlighting & URL Slug Rules](#43-titles-gold-highlighting--url-slug-rules)
  - [4.4 Dynamic Group Discount Tiers & Vehicle Guide](#44-dynamic-group-discount-tiers--vehicle-guide)
  - [4.5 Passenger Category Rules & Tour Add-Ons](#45-passenger-category-rules--tour-add-ons)
  - [4.5.1 Important Pricing Notes (Pop-up Modal for One-Day & Multi-Day Tour Packages)](#451-important-pricing-notes-pop-up-modal-for-one-day--multi-day-tour-packages)
  - [4.6 Day-by-Day Itinerary, Dynamic Meals, Hotels & Gallery](#46-day-by-day-itinerary-dynamic-meals-hotels--gallery)
  - [4.7 Editing Live Packages Safely (`/managepackages`)](#47-editing-live-packages-safely-managepackages)
- [5. Destinations Management (`/destinations`, `/managedestinations`)](#5-destinations-management-destinations-managedestinations)
- [6. Blog Articles & FAQs (`/blogs`, `/manageblogs`, `/faqs`, `/managefaqs`)](#6-blog-articles--faqs-blogs-manageblogs-faqs-managefaqs)
- [7. Date Availability, Service Pricing & Guidelines (`/newupdates`, `/servicepricing`, `/servicenotes`)](#7-date-availability-service-pricing--guidelines-newupdates-servicepricing-servicenotes)
- [8. Users, Media Gallery, Reviews & Contact (`/users`, `/imageupload`, `/comments`, `/contact`)](#8-users-media-gallery-reviews--contact-users-imageupload-comments-contact)
- [9. Legal Documents & Operations Log (`/legaldocs`, `/adminlogs`)](#9-legal-documents--operations-log-legaldocs-adminlogs)
- [10. Pre-Publish Tour Checklist](#10-pre-publish-tour-checklist)
- [11. Common Issues & Troubleshooting](#11-common-issues--troubleshooting)

---

## 1. System Requirements & Navigation

> [!IMPORTANT]
> **Desktop-Only Requirement:** The Admin Panel enforces `DesktopOnlyGuard`. Always operate on a PC or laptop with a viewport width of **`≥ 1024px`** to prevent accidental edits on complex pricing grids and itineraries.

- **Hover Sidebar:** The dark left navigation rail stays compact (`IT` logo) and smoothly expands on mouse hover, revealing all **11 module groups**.
- **Recommended Browsers:** Latest Google Chrome, Microsoft Edge, Safari, or Firefox.
- **Vercel-Style Hover Scroll Text (`HoverScrollText`):**
  - Columns with long titles, questions, customer answers, or route highlights (e.g. Package Names, FAQs, Service Inquiries) are constrained to a clean, single line to keep tables strictly aligned.
  - **Hover to Read:** Hovering over any long text cell automatically scrolls the text smoothly to the left at a comfortable reading pace (~45px/second). Moving your mouse away immediately resets the text back to the beginning.
  - Text that naturally fits inside the cell does not scroll.

### Operational Reference ID Schema

Every customer interaction, booking, inquiry, and review generates a standardized branded Reference ID for instant search, support, and accounting:

| Module                               | Entity Type                   | Prefix Format                   | Example                         | Purpose & Operational Use                                                 |
| :----------------------------------- | :---------------------------- | :------------------------------ | :------------------------------ | :------------------------------------------------------------------------ |
| **Users (`/users`)**                 | Customer Accounts             | `IKISAKI-XXXXXX`                | `IKISAKI-8F42M9`                | Customer support lookups, VIP tracking, and verified status verification. |
| **Tour Bookings (`/tours`)**         | Fixed Package Bookings        | `IK-XXXXXXXX`                   | `IK-91428301`                   | Customer booking vouchers, invoicing, and reservation confirmations.      |
| **Tour Services (`/tourservices`)**  | Custom, Chauffeur & Transfers | `SRV-XXXXXXXX`                  | `SRV-5E8A1D3C`                  | Fleet coordination, chauffeur allocations, and tailor-made pricing.       |
| **Contact Inquiries (`/contact`)**   | Contact Us Inquiries          | `INQ-XXXXXXXX`                  | `INQ-2F7B0A94`                  | Direct customer support, email ticketing, and WhatsApp inquiries.         |
| **Reviews & Feedback (`/comments`)** | Package Reviews / Feedback    | `REV-XXXXXXXX` / `FDB-XXXXXXXX` | `REV-3A9F1B2C` / `FDB-7E0D4C8A` | Review moderation, verification, and direct administrative replies.       |
| **FAQs & Help (`/managefaqs`)**      | Support Questions & Answers   | `FAQ-XXXXXX`                    | `FAQ-8A1D3E`                    | Support ticket categorization and multilingual Help Center mapping.       |

---

### 1.2 Silent Auto-Save & Crash-Resilient Draft Recovery Guide (All Forms)

> [!TIP]
> **Never lose typed work again:** The Admin Panel features an offline-resilient background auto-save system across all creation and update forms. Whether your power cuts, battery dies, browser crashes, or you accidentally close your tab, your typed text is preserved on your computer!

#### 1. Supported Forms
This auto-save protection runs across all 7 primary authoring and edit forms:
- **Tour Packages:** Adding new packages (`/addpackage`) and editing existing packages (`/managepackages`).
- **Destinations:** Adding new destinations (`/destinations`) and editing existing destinations (`/managedestinations/[id]/edit`).
- **Blog Articles:** Creating new blogs (`/blogs`) and editing blogs (`/manageblogs/[id]/edit`).
- **FAQs:** Adding new questions (`/faqs`) and editing questions (`/managefaqs/[id]/edit`).
- **Service Pricing:** Charter, Custom Tour, and Transfer rate card managers (`/servicepricing`).
- **Service Guidelines:** Vehicle specs and driver/guide notes (`/servicenotes`).
- **Legal Documents:** Terms, Privacy & policy documents (`/legaldocs`).

#### 2. Live Auto-Save Indicator (Bottom-Right Screen Corner)
While typing in any form, look at the bottom-right corner of your screen:
- 🟢 **`Draft Auto-Save: Active`**: The system is standing by and monitoring your inputs.
- ⏳ **`Saving draft...`**: The system is quietly writing your changes to local storage.
- 🛡️ **`Draft Protected (12:20:17 AM)`**: A green pulsing light confirms your latest work is securely saved with exact timestamp.
- 💾 **`Save Draft Now` Button**: Want extra peace of mind before stepping away from your desk? Click this button to immediately force-save your draft on the spot.

#### 3. Accidental Navigation Safety (Top-Right Confirmation)
If you are typing in a form and accidentally click a sidebar link, the Back button, or another menu:
- A clean, modern prompt appears in the **top-right corner**:
  - **`Leave & Keep Draft` (Green)**: Takes you to the new page while guaranteeing that everything you typed stays safely saved in your browser.
  - **`Stay on Page` (Grey)**: Closes the prompt and keeps you on the form so you can continue typing.
- *Zero Browser Blocks*: You will never see annoying browser pop-ups saying *"Changes you made may not be saved"*, and your browser will never block dialogs.

#### 4. Reopening Your Draft (Restore vs. No Need)
When you return to any form that has unsaved work, a floating amber card appears in the bottom-right corner:
- **`Draft Found (Timestamp)`**: Displays the exact time your previous work was saved.
- **🟢 `Restore`**: Click to restore all your previous inputs in 1 click! This automatically restores:
  - Multilingual translations across all language tabs (English,Japanese, and any custom languages).
  - Highlights, itineraries, categories, and custom URL slugs.
- **🗑️ `No Need`**: Click if you don't need the old draft anymore. It safely clears the draft and leaves the form at a clean state (or the original database version).

#### 5. Automatic Clean-Up
As soon as you click **"Publish Package"**, **"Update Destination"**, **"Save Blog"**, or **"Update FAQ"** and the form successfully saves to the server, the temporary local draft is **automatically cleared**. You don't have to manually delete anything!

---

### 1.3 Real-Time Form Status Tracker & Multilingual Assistant (All Forms)

> [!TIP]
> **Complete Forms with Confidence:** When creating or editing complex items (Tour Packages, Destinations, Blogs, FAQs, Legal Policies, and Service Pricing/Notes), a real-time completion tracker helps you ensure that no field, description, or Japanese translation is accidentally missed!

#### 1. Docked Floating Pill (Right Screen Edge)
- A compact vertical pill is docked neatly along the right side of your screen:
  - 🟢 **`100% FORM STATUS`**: All recommended English and Japanese fields are filled and ready to publish.
  - 🔵 **`XX% FORM STATUS`**: Live completion percentage updating in real time as you type.
- **Always Accessible:** The pill stays pinned to your screen as you scroll up and down long forms.

#### 2. Slide-Out Quality Checklist Drawer
Click the pill to open the slide-out checklist drawer:
- **Comprehensive Field Inspection:** Inspects all key inputs—Titles, Category, Duration, Highlights, Overview, Itinerary days, Meals, Accommodations, and Translations.
- **Status Badges:** Each item shows a clear status (e.g., `✓ Filled` or `Empty`), indicating whether it is in English (`EN`) or Japanese (`JA`).
- **Filter Tabs:** Quickly filter between **`All`**, **`Empty`** (fields needing your attention), and **`Filled`** (completed fields).

#### 3. 1-Click "Jump to field" with Auto-Language Switch & Focus Highlight
Clicking any field row or the **`Jump to field →`** link triggers smart navigation:
- **Auto-Close:** The drawer smoothly closes immediately so your view of the form is completely clear.
- **Auto-Language Switching:** If the field belongs to another language (such as Japanese), the form automatically switches the active language tab for you.
- **Smooth Auto-Scroll & Temporary Highlight:** The page smoothly scrolls directly to the exact input field and temporarily flashes a colored outline (`Rose` for empty fields, `Emerald` for filled fields) so your eyes land on the exact spot to type.
- **Automatic Cursor Focus:** Your cursor is immediately placed inside the input field, ready for you to type without manual clicking.

#### 4. Helpful Best-Practice Guidance
- A clear English advice note at the bottom of the drawer reminds you of SEO benefits and prompts you to double-check all translations and details before publishing live to international travelers.

---

## 2. Dashboard & Platform Analytics (`/dashboard`)

- **Month Picker:** Switch between reporting months in the top-right dropdown.
- **KPI Cards:** Monitor **Total Visitors**, **Feed Impressions**, **Total Clicks**, and **Avg. SEO Position** (`#` rank change).
- **Daily Growth Chart:** Hover over any day in the Recharts line/area chart to inspect traffic spikes and high-demand windows.

---

## 3. Bookings, Services & PDF Itinerary Studio (`/tours`, `/tourservices`, `/itinerary-editor`)

### Fixed Tour Bookings (`/tours`)

- Lists direct reservations submitted from published **One-Day** and **Multi-Day** tour pages.
- Use **Filter By** (`All Fixed Packages`, `One-Day Tours`, `Multi-Day Tours`) to sort requests.
- Inspect client details, journey date, and exact traveler breakdown (`Adults`, `Couples`, `Children`, `Infants`).
- Update booking status live via the color-coded selector: `Pending` · `Confirmed` · `Completed` · `Cancelled`.

### Tour Services (`/tourservices`)

- Organized into 3 tabs: **Custom Made Tours**, **Private Chauffeur**, and **Transfers**.
- Filter leads by status: `All` · `Pending` · `Approved` · `Active` · `Rejected`.

> [!TIP]
> After confirming a peak-season booking, block unavailable fleet dates in **`/newupdates`** and record chauffeur/guide allocations inside **`/adminlogs`**.

### 3.3 PDF Itinerary Studio & Word Hub (`/itinerary-editor`)

The **PDF Itinerary Studio** is a Microsoft Word-style desktop workspace engineered to draft, customize, and generate high-precision, Japanese travel agency-standard (HIS style) A4 printable itineraries and guest travel vouchers.

> [!IMPORTANT]
> **CRITICAL DISTINCTION — TWO SEPARATE ITINERARY SYSTEMS:**
>
> - **Website Package Itinerary Builder (`/addpackage` & `/managepackages`, Section 4.6):** Builds the standard daily itinerary schedules and meal inclusions displayed publicly on `www.ikisakitours.com`. Stored in PostgreSQL via backend APIs.
> - **PDF Itinerary Studio (`/itinerary-editor`, Section 3.3):** Generates customized, print-ready A4 PDF travel vouchers for confirmed travelers. Stored locally in browser `localStorage` (`ikisaki_itinerary_drafts`). Do not confuse or mix up these two distinct tools!

#### 1. Document Hub Entry Modes

- **Blank Document:** Start from scratch with a clean slate, default remarks, and official Ikisaki branding.
- **From Tour Booking:** 1-click import from confirmed tour bookings (`/tours`). Automatically populates:
  - Lead Guest Name and Party size breakdown (e.g. `PRAMOD PREMUDU PARTY (PAX: 2)`).
  - Room Configurations (`1TWN`, `1DBL`, `1SGL`, `FAMILY`).
  - Airline Flight Schedules (airline number, route, dates, and times).
  - Tour Dates, Destinations, and Day-by-Day schedule contents.

#### 2. Live Form Editor Features (Left Pane)

- **Tour Info (Metadata):** Tour Package Title, Date Range (`26-NOV to 3-DEC`), and Reference Code (`IK-XXXX`).
- **Guests & Rooms:** Manage traveler names and room type drop-downs.
- **Flight Schedules:** Add inbound/outbound flights with routes (e.g. `NRT - CMB`), flight numbers, and dates.
- **Day-by-Day Content:**
  - Day heading and date strings.
  - **Activities:** Multi-line text field with a dedicated **Trash (`🗑️`)** icon to delete the section for any day.
  - **Scenic Stops & Viewpoints:** Multi-line text field with a dedicated **Trash (`🗑️`)** icon to delete the section for any day.
  - **Tour Highlights & Day Notes:** Multi-line text field with a dedicated **Trash (`🗑️`)** icon to delete the section for any day.
  - **Instant Section Restore:** If an admin deletes Activities, Scenic Stops, or Highlights, convenient restore buttons (`+ Add Activities`, `+ Add Scenic Stops`, `+ Add Tour Highlights`) appear at the bottom of the day card to bring them back anytime.
  - **Custom Sections (`+ Add Custom Section`):** Add unlimited custom sections with a **Section Title** and **Description/Notes** field. Each newline (`Enter` key or click) automatically formats as an aligned bullet point (`• `) in the preview. Includes individual Trash icon to delete anytime.
  - **Hotel Check-In:** Dedicated property name field formatted to standard voucher specifications.
  - **Meal Indicators:** Breakfast, Lunch, and Dinner drop-downs (`HOTEL`, `CLIENT`, `NONE`, `BOX MEAL`, `RESTAURANT`, `AIRPORT`).
- **Important Remarks & Tour Conditions:** Multi-line conditions with automatic bullet point sanitization (prevents double-bullet glitches).
- **Official Branding & Company Details:** Embedded legal entity name (`Ikisaki Tours (Private) Limited`), registration numbers (`PV 79171`, `SLTDA/SQA/PRO/01234`), Malabe headquarters address, phone (`+94 75 797 2582`), and email (`info@ikisakitours.com`).

#### 3. Japanese Agency-Standard (HIS Style) A4 Print & PDF Preview (Right Pane)

- **High-Precision Layout:** Clean borders, bold table headers (`Date`, `Tour Content`, `Meals`), light semibold day headings, `font-normal` body typography, and strictly vertically aligned Meal indicators (`B - HOTEL`, `L - CLIENT`, `D - HOTEL`).
- **Dual-Language Switching:** 1-click switch between **(EN)** English and **(JA)** Japanese. Company legal name `Ikisaki Tours (Private) Limited` is strictly kept in English in both modes.
- **A4 Zoom & PDF Export:** Responsive zoom (`75%`, `90%`, `100%`, `110%`) and 1-click print-ready PDF export via browser print stylesheet (`@media print`).
- **Local Draft Resilience:** All drafts auto-save to browser `localStorage` (`ikisaki_itinerary_drafts`). Open, edit, or delete saved drafts from the Document Hub at any time. Survives browser restarts and computer reboots.

---

## 4. Creating & Managing Tour Packages (`/addpackage`, `/managepackages`)

### Recommended Tour Publishing Workflow

```mermaid
flowchart LR
  A["1. Create Destinations\n(/destinations)"] --> B["2. Add Package or\nUpload JSON (/addpackage)"]
  B --> C["3. Fill EN + JA\nTitle & Gold Highlight"]
  C --> D["4. Set Group Tiers,\nRules & Add-Ons"]
  D --> E["5. Test Live\nPricing Simulator"]
  E --> F["6. Build Itinerary\nMeals & Hotels"]
  F --> G["7. Attach Gallery\nPhotos & Save"]
```

### 4.1 Multilingual Switcher (`EN` / `JA` / `+`)

1. Fill in **English (`EN`)** first (required fields).
2. Click **`JA`** in the top bar and translate all localized fields into Japanese.
3. Click **`+`** to add any additional 2-letter ISO language code (`fr`, `de`, `es`, `zh`).

### 4.2 Fast Creation with JSON Import & Direct AI Paste

You can populate new tour packages, pricing notes, and multilingual itineraries in seconds using two convenient methods:

#### Method A: ⚡ 1-Click Paste & Apply from AI (Super Fast — No Files or Notepad!)
1. Open **`/manual` → Section 12 (AI JSON Prompt Studio)**.
2. Select your tour type (**One-Day Tour** or **Multi-Day Tour**) from the dropdown.
3. Click **`Copy AI Prompt with JSON`** (or **`Copy Prompt Only`**).
4. Paste it into Google Gemini, ChatGPT, or Claude. Type your tour notes, ideas, or prices at the bottom in English,Japanese.
5. In Gemini or ChatGPT, click the **Copy** button on the AI's generated JSON response.
6. Return to **`/addpackage`** (or `/destinations` or `/blogs`) and click the amber **`1-Click Paste & Apply`** button right inside the dropzone!
7. That's it! The system reads your clipboard directly, strips any markdown code blocks, and automatically populates all multilingual titles, day-by-day itineraries, and pricing notes in 1 single click!
8. Check the **Form Status Tracker** pill on the right to verify 100% completion, attach your photos using the interactive 16:9 cropper, and click **Save Package**.

#### Method B: Upload `.json` File
1. Download a template from [`public/sample-packages/`](./public/sample-packages) (or from `/manual`):
   - `sample-oneday-tour.json`
   - `sample-multiday-tour.json`
2. Customize the fields and drop the file into the **`📁 Upload File`** dropzone at the top of `/addpackage`.
3. Manually attach **Gallery Images** and click **Save Package**.

### 4.3 Titles, Gold Highlighting & URL Slug Rules

| Field                                    | Behavior & Best Practice                                                                                                                          |
| :--------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Package Title (Title 1)**              | Full tour name (e.g., `The Ultimate Sri Lanka Grand Explorer`).                                                                                   |
| **Highlighted Words in Title (Title 2)** | Exact substring inside Title 1 to render in **Gold Italic** on the website (e.g., `Ultimate Sri Lanka`).                                          |
| **URL Slug (Auto & Read-Only)**          | Auto-generated **strictly from English Title 1** (e.g., `sigiriya-day-tour`). Slugs should be concise and elegant (3 to 6 key words max, avoiding overly long or verbose URLs). To prevent broken website links or manual typos, this field is strictly **read-only**. |
| **Badge**                                | Choose from 18 conversion badges (`Best Seller`, `Top Rated`, `All-Inclusive Package`, `Instant Confirmation`, `UNESCO Heritage Explorer`, etc.). |

> [!WARNING]
> **Japanese Highlight Rule (Kanji vs Katakana):**  
> Highlighting matches exact characters inside Title 1. Always copy the exact Japanese substring directly from Title 1!
>
> - **Correct:** Title = `究極のスリランカ・グランドエクスプローラー` → Highlight = `究極のスリランカ` (Highlights in Gold!)
> - **Incorrect:** Title = `究極のスリランカ...` → Highlight = `アルティメット・スリランカ` (Kanji ≠ Katakana → No highlight!)

### 4.4 Dynamic Group Discount Tiers & Vehicle Guide

| Tier Label                            | Min Pax | Max Pax | Sri Lanka Vehicle Class          | Cost Economics                                      |
| :------------------------------------ | :-----: | :-----: | :------------------------------- | :-------------------------------------------------- |
| **Solo (1 Person)**                   |   `1`   |   `1`   | Sedan Car (Prius / Axio)         | 1 guest covers 100% of vehicle & guide cost         |
| **Couple (2 Persons)**                |   `2`   |   `2`   | Sedan Car (1 Double Room)        | Fixed vehicle/guide costs split by 2 (~35–40% drop) |
| **Small Group (3–4 Persons)**         |   `3`   |   `4`   | Flat-Roof Van (KDH / Noah)       | Ideal for small groups with luggage                 |
| **Medium Group (5–7 Persons)**        |   `5`   |   `7`   | High-Roof Van (Toyota KDH)       | 9-seater layout with suitcase space                 |
| **Large Group (8–15 Persons)**        |   `8`   |  `15`   | Mini Coach (Rosa / Coaster)      | Covers 8–15 pax; next custom tier starts at `16`    |
| **Coach Group (16–30+)** _(Optional)_ |  `16`   |  `30`   | Luxury Tour Coach (33–45 Seater) | Corporate & large family groups                     |

> [!CAUTION]
> **Zero Gaps & Zero Overlaps Rule:**  
> Each tier's **Min Pax** must equal the previous tier's **Max Pax + 1** (e.g., `1–1`, `2–2`, `3–4`, `5–7`, `8–15`, `16–30`). Leaving a gap causes travelers in that gap to fall back to the Solo (highest) rate!

### 4.5 Passenger Category Rules & Tour Add-Ons

- **Couple (2 Adults):** Counts as 2 paying guests toward Group Tiers. Use `Auto (2 × Active Tier)` so couples in larger groups receive group discounts, or set a `Fixed` pair rate.
- **Child (Age 2–12):** Default `50%` of the active adult tier rate (or set a `Fixed` USD fee).
- **Infant (Under 2):** Keep at `$0` for free lap travel, or set a fee for baby car-seat rental.

| Add-On Type     | Code          | How It Calculates                                 | Examples                                             |
| :-------------- | :------------ | :------------------------------------------------ | :--------------------------------------------------- |
| **Per Person**  | `per_person`  | `Price × Guest Quantity` (capped at total guests) | 1st Class Train Upgrade, Ayurveda Spa, Yala VIP Jeep |
| **Per Room**    | `per_room`    | `Price × Selected Rooms`                          | Single Room Supplement, Extra Bed                    |
| **Per Booking** | `per_booking` | **One-time flat fee** (single checkbox)           | VIP Luxury Van Upgrade, Private Photographer & Drone |

> [!TIP]
> Always verify every rate combination using the **Live Pricing Preview Simulator** at the bottom of the Pricing section before saving.

### 4.5.1 Important Pricing Notes (Pop-up Modal for One-Day & Multi-Day Tour Packages)

> [!IMPORTANT]
> **CRITICAL DISTINCTION — TWO DIFFERENT "PRICE NOTES" IN THE SYSTEM:**
> - **Package Important Pricing Notes (This Section — `/addpackage` & `/managepackages`):** Directly controls the "Important Pricing Notes" popup modal seen by travelers when viewing or booking any **One-Day or Multi-Day Tour Package** on the customer website (`www.ikisakitours.com/tours/[slug]`).
> - **Service Guidelines & Fleet Specs (`/servicenotes`, Section 7):** Controls the fleet vehicle specifications, luggage capacities, and driver/guide notes for standalone **Private Chauffeur, Airport Transfer, and Custom Tours**.  
> **Do not confuse or mix up these two distinct tools!**

#### 1. What Are Important Pricing Notes?
When international guests view a tour package on the website, they can click to open an **Important Pricing Notes** popup modal that explains how dynamic pricing, room sharing, child discounts, and vehicle inclusions work.

#### 2. How to Manage Them in the Admin Panel
Open **`/addpackage`** (when creating a tour) or **`/managepackages` → Edit** (for an existing tour) and locate the **Important Pricing Notes** block at the top of the Pricing Section:
1. **Multilingual Editing:** Switch between the **EN** and **JA** tabs (or any custom language code) to enter localized **Note Titles** and **Note Descriptions**.
2. **Add Custom Notes:** Click **`+ Add Note`** to add any package-specific booking rule or policy.
3. **Delete Unwanted Notes:** Click the **Trash (`🗑️`)** icon on any note to remove it.
4. **Reset Standard Defaults:** Click **`Reset Defaults`** to restore the 3 official Ikisaki guidelines:
   - **Dynamic Group Pricing (ダイナミックグループ料金):** Explains how price per person decreases as group size increases.
   - **Traveler Categories (旅行者区分と料金):** Explains couple rates, child age discounts (2–11 yrs), and free infant travel.
   - **Comprehensive Inclusions (充実のパッケージ内容):** Lists private AC vehicle, dedicated chauffeur-guide, fuel, highway tolls, and hotels.

> [!TIP]
> **Admin Writing Tip:** Please keep each note's Title and Description short and concise (1–2 sentences). Short sentences keep the traveler's mobile and desktop popup modal clean, professional, and effortless to read.

### 4.6 Day-by-Day Itinerary, Dynamic Meals, Hotels & Gallery

- **Dynamic Meals (`+ Add Meal`):** Add each meal as its own line so guests clearly see inclusions & exclusions (e.g., `Breakfast Included`, `Lunch Not Included`, `Gourmet Dinner Included`).
- **Dynamic Accommodation (`+ Add Accommodation`):** List one or more hotel options per overnight stay (e.g., `Heritance Kandalama (5-Star)`, `Aliya Resort & Spa (4-Star)`). Each entry renders with its own gold icon on the website.
- **Route Flow, Locations, Scenic Stops & Activities:** Fill in EN and JA for clean arrow-connected route pills and timelines.
- **Gallery Images & Interactive 16:9 Image Cropper:**
  - At least **1 high-resolution landscape photo** is mandatory for new packages (recommended `< 2MB`, WebP/JPG).
  - **Visual 16:9 Cropper:** Click the blue Crop icon (`✂`) on any uploaded photo card to open the cropper modal. You can pan, drag, and zoom the photo inside a fixed 16:9 widescreen frame to ensure the focal point (e.g. mountain peaks, monuments, or people) is perfectly centered without heads or scenery being cut off on customer screens.
  - **Direct-to-WebP Compression:** Cropped images are automatically converted to optimized `.webp` format in real time, saving up to 80%–90% of file size (e.g., `80 MB → 385 KB`) with zero visible quality loss.

### 4.7 Editing Live Packages Safely (`/managepackages`)

Click **Edit** on any package row to modify text, badges, pricing tiers, add-ons, or itineraries via safe text-only **`PATCH`** updates without overwriting existing gallery images.

---

## 5. Destinations Management (`/destinations`, `/managedestinations`)

- Create destinations in `/destinations` **before** linking them inside the Tour Package Destination Sequence Picker.
- Supports **DestinationJsonUploader**, Basic Info, Quick Facts, Multilingual Content (`EN`/`JA`), and Media.
- Edit published destinations anytime at `/managedestinations` → **Edit** (`/managedestinations/[id]/edit`).

---

## 6. Blog Articles & FAQs (`/blogs`, `/manageblogs`, `/faqs`, `/managefaqs`)

### How to Add & Manage Blog Articles (`/blogs`, `/manageblogs`)

1. Open **`/blogs`** (optionally upload `sample-blog.json` via `JsonImporter`).
2. In the **EN** tab, fill in **Title** (auto-generates URL Slug), **Author**, **Category**, **Read Time**, **Summary**, and full **Blog** body.
3. Switch to **JA** (or click **`+`** to add another ISO language) and translate all fields.
4. Attach cover photos via `ImageUploader` and click **Save**.
5. Edit or delete published articles anytime at **`/manageblogs`** → **Edit** (`/manageblogs/[id]/edit`).

### How to Add & Manage FAQs (`/faqs`, `/managefaqs`)

1. Open **`/faqs`** and start in the **English (`EN`)** tab.
2. Fill in **Category** (e.g., `Booking & Payments`, `Airport Pickup`), **Question**, and **Answer**.
3. Switch to the **JA** tab (or click **`+`** for custom languages) and enter the Japanese Category, Question, and Answer.
4. Click **Create FAQ** — the form resets and the new FAQ appears immediately below.
5. To edit or delete later, open **`/managefaqs`** → **Edit** (`/managefaqs/[id]/edit`) or **Delete**.

---

## 7. Date Availability, Service Pricing & Guidelines (`/newupdates`, `/servicepricing`, `/servicenotes`)

- **How to Block / Open Dates (`/newupdates`):**
  1. Choose the Month/Year on the calendar and click any date.
  2. In `DateConfigPanel`, select which Tour Types are closed on that date.
  3. Add multilingual closure notes (`EN` / `JA` / `+`) explaining the reason (e.g. `Fully Booked`).
  4. Verify `ClosedDatesList` and click **Save Changes**.
- **Service Pricing (`/servicepricing`):** Switch across 3 tabs (**Charter Service Rates**, **Custom Tour Pricing**, **Transfer Rates**), edit localized `EN`/`JA`/`+` rates, and click **Save Changes**.
- **Service Guidelines (`/servicenotes`):** Select Service Type (`custom`, `chauffeur`, `transfer`), configure Vehicle Type, Starting Price, Passenger & Luggage Capacity, Driver/Guide/Driver+Guide rates, and `EN`/`JA` policy bullet notes.

---

## 8. Users, Media Gallery, Reviews & Contact (`/users`, `/imageupload`, `/comments`, `/contact`)

### How to Manage Registered Users (`/users`)

1. Open **`/users`** to view the **Total Customers KPI Bar** (`Active Accounts`, `VIP Members`, `Verified`, `Suspended`) and customer directory.
2. **Branded Customer Reference ID (`IKISAKI-XXXXXX`):**
   - Every registered customer receives a clean, human-readable branded reference code (e.g., `IKISAKI-8F42M9`) upon email or social OAuth sign-up (auto-backfilled for legacy accounts).
   - Displayed as an amber badge next to the customer's email with a 1-click **Copy ID** action.
   - Use this ID for phone/email support lookups, dispute resolution, and future referral programs.
3. **Omni-Search Bar:** Search instantly across **Customer Name**, **Email Address**, **Country**, **Database UUID**, or **Branded IKISAKI Reference ID**.
4. **Real-time Zero-Trust Access Suspension (`Active` ↔ `Blocked`):**
   - Click the Access status toggle badge (`Active` ↔ `Blocked`) on any table row or card.
   - When set to **Blocked** (`hasAccess: false`), the backend's `JwtAuthGuard` immediately rejects all authenticated API requests (HTTP 403 `ACCOUNT_SUSPENDED`), and the customer website locks them out with **Zero-Flash** to the dedicated dark luxury `<AccessRestricted />` screen.
   - Suspended customers are strictly blocked from submitting bookings, creating reviews, requesting custom chauffeur tours, or navigating any page.
5. **Toggle VIP Tier (`👑`):** Click the VIP button to award or remove VIP Member status (adds a gold Crown badge to their avatar).
6. **Toggle Verified (`✓`):** Click Verified to add or remove the blue verified checkmark.
7. **Two-Factor Authentication (`2FA`):** A teal `2FA` badge appears automatically next to customer names who have activated Google Authenticator / Authy on their profile.
8. **View Technical UUID:** Click the **Eye icon** on any card or row to reveal or hide the internal database primary key.

### Media Gallery (`/imageupload`)

> [!IMPORTANT]
> **Strict Upload Rules:** `/imageupload` accepts **`.webp` files ONLY** and a maximum of **4 images per batch**. Convert JPG/PNG files to `.webp` before staging.

### Reviews & Feedback (`/comments`) & Contact Inbox (`/contact`)

- **Reviews (`/comments`):** Filter by `All Types`, `Website Feedback`, `Package Review`, or **`By Not Responded`**; toggle public visibility; and post official **Admin Replies** beneath customer reviews.
- **Contact (`/contact`):** Read public Contact Us submissions and delete resolved/spam entries.

---

## 9. Legal Policies & Admin Operations Log (`/legaldocs`, `/adminlogs`)

### How to Add & Edit Legal Policy Documents (`/legaldocs`)

1. Open **`/legaldocs`** and click **New Document** in the left `DocumentSidebar` to open the **New Policy Document** modal.
2. Enter **Document Title** (e.g., `Cancellation Policy`) — the unique **Document ID (Slug)** is automatically generated (`cancellation-policy`) and kept strictly **read-only** to ensure stable URLs. Set **Eyebrow** (`Legal & Compliance`), **Accent Color**, and **Last Updated** date, then create.
3. Select the document in the sidebar and click **`+ Add Section`** to add ordered clauses (**Heading**, **Content**, and nested **Sub-Items**).
4. Switch the top language switcher from **EN** to **JA** (or click **`+`**) and translate Title, Eyebrow, Sections, and Sub-Items.
5. Use the docked **Form Status Drawer** to ensure all section titles, paragraphs, and nested sub-item texts across English and Japanese are complete. Clicking any item automatically jumps to and highlights that exact field.
6. Click **Save Changes** to publish live to the website footer legal pages.

### How to Record Daily Operations Logs (`/adminlogs`)

1. Open **`/adminlogs`** and select a **Log Type**: `👤 Allocation`, `📅 Schedule`, `⚠️ Issue / Alert`, or `📝 General Note`.
2. Optionally add a **Request ID** (e.g., `req_1`) and **Assigned Staff** (e.g., `Saman (Driver)`).
3. Enter your operational note and submit to append it to the live team timeline.

---

## 10. JSON Structure Templates & AI Content Generator Workflow

Every JSON-importable module in the Admin Panel has a ready-to-download template in [`public/sample-packages/`](./public/sample-packages) (and inside **`/manual` → Section 12** with 1-click Copy & AI Prompts):

| Template File               | Module                     | Upload Route    |
| :-------------------------- | :------------------------- | :-------------- |
| `sample-oneday-tour.json`   | One-Day Tour Packages      | `/addpackage`   |
| `sample-multiday-tour.json` | Multi-Day Tour Packages    | `/addpackage`   |
| `sample-destination.json`   | Sri Lanka Destinations     | `/destinations` |
| `sample-blog.json`          | Multilingual Blog Articles | `/blogs`        |

> [!TIP]
> **Using AI (ChatGPT / Gemini / Claude) to Generate JSON Files in 1 Step:**
>
> 1. Open **`/manual` → Section 12 (JSON Templates & AI Prompts)** inside the Admin Panel.
> 2. Click **`Copy AI Prompt with JSON`** — this automatically bundles both the instructions AND the full template schema onto your clipboard in a single click!
> 3. Paste directly into your AI tool, add your rough notes (English, Japanese) at the bottom, and send.
> 4. In Gemini or ChatGPT, copy the generated JSON response. Open the form on `/addpackage`, `/destinations`, or `/blogs`, and simply click **`1-Click Paste & Apply`** right inside the dropzone! All multilingual text, itineraries, and pricing notes populate in 1 click with zero need to create, save, or manage `.txt` or `.json` files in Notepad.

---

## 11. Pre-Publish Tour Checklist

- [ ] **Form Readiness Status Pill** on the right side indicates **`100% Form Completed`** (verified across Tour Packages `/addpackage`, Destinations `/destinations`, and Blog Articles `/blogs` & `/manageblogs/[id]/edit`).
- [ ] Both **English (`EN`)** and **Japanese (`JA`)** tabs are completely translated.
- [ ] **Highlighted Words (Title 2)** matches exact characters inside **Package Title (Title 1)** in _both_ `EN` and `JA`.
- [ ] **URL Slug** is clean, readable, and unique.
- [ ] **Group Discount Tiers** have **zero gaps** and **zero overlaps**.
- [ ] Verified final totals in the **Live Pricing Preview Simulator**.
- [ ] Added explicit dynamic **Meals** and **Accommodation** items per itinerary day.
- [ ] Attached **Destinations** in chronological route order.
- [ ] Selected at least **1 high-resolution landscape Gallery Image**.

---

## 12. Common Issues & Troubleshooting

| Issue                                            | Module          | Root Cause                                                                  | Solution                                                                                                               |
| :----------------------------------------------- | :-------------- | :-------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------- |
| **`500 Error` / `packages_slug_unique`**         | Tour Packages   | Another tour already uses the exact same URL slug.                          | Slightly modify English **Package Title (Title 1)** for a unique slug, or edit the existing tour in `/managepackages`. |
| **Japanese title has no Gold Highlight**         | Tour Packages   | Kanji vs Katakana mismatch between Title 1 and Title 2.                     | Copy the exact Japanese substring directly from Title 1 into Highlighted Words (Title 2).                              |
| **Save Package blocked while on `JA` tab**       | Tour Packages   | Core English (`EN`) required fields are empty.                              | Switch back to the **`EN`** tab, fill all required English fields, attach images, and save.                            |
| **No gallery upload in `/managepackages`**       | Tour Packages   | `/managepackages` uses text-only `PATCH` to protect existing photos.        | Use `/managepackages` for text/pricing/itinerary edits and `/addpackage` for new photo uploads.                        |
| **Sudden Solo price jump for 3–4 or 5–7 guests** | Dynamic Pricing | A gap exists between `Max Pax` of one tier and `Min Pax` of the next.       | Edit tiers in `/managepackages` so every `next.minPax === prev.maxPax + 1`.                                            |
| **`Invalid JSON file format` error**             | Media & JSON    | AI output included ` ```json ` backticks, extra text, or `.txt` extension.  | Ensure the file starts with `{`, ends with `}`, has no markdown fences, and ends in `.json`.                           |
| **`Please select at least one gallery image`**   | Media & JSON    | JSON import fills text/pricing only — never image binaries.                 | Attach at least 1 tour photo manually in the Gallery section before saving.                                            |
| **Media Gallery rejects uploaded files**         | Media & JSON    | Non-WebP format (`.jpg`/`.png`) or more than 4 files selected.              | Convert images to **`.webp`** and upload at most **4 images per batch**.                                               |
| **Wrong Hero image on Destination page**         | Media & JSON    | Index 0 (first photo, ★ Hero) is used as the main banner (max 6 photos).    | Clear staged photos and select your main Hero landscape photo **first**.                                               |
| **Blocked dates still open on website**          | Availability    | Clicking dates stages local changes until **Save Changes** is clicked.      | Review `ClosedDatesList`, click **Save Changes**, and wait for confirmation.                                           |
| **Legal Doc `ID already in use` / lost edits**   | Legal Docs      | Duplicate policy Document ID or unsaved editor changes.                     | Choose a unique Title/ID, check **Live Preview**, and click **Save** before leaving.                                   |
| **`401/403` error or `Desktop Screen Required`** | System & Auth   | Missing API key, backend cold start (3–5s), or narrow viewport (`< 768px`). | Wait 5s & refresh for cold starts; verify `.env.local` keys; open on desktop (`≥ 1024px`).                             |

---

## 13. November 19, 2026 Operational Upgrades (from 07:45 AM onwards)

### 13.1 Universal 1-Click Live Visibility Toggle

- **Modules Covered:** Tour Packages (`/managepackages`), Blog Articles (`/manageblogs`), Destinations (`/managedestinations`), and FAQs (`/managefaqs`).
- **Functionality:**
  - Allows operations staff to instantly toggle any item between **Live on Site** (Emerald badge) and **Hidden / Draft** (Slate badge) with a single click.
  - Public website queries automatically filter `WHERE isLive = true`, preventing unfinished drafts or seasonal tours from appearing to guests or search engines.
  - Each module features an **All Visibility** dropdown filter (`All Visibility`, `Live on Site`, `Hidden / Drafts`) to inspect active vs staged inventory.

### 13.2 Edit-Mode Image Upload Isolation

- **Modules Covered:** Edit Destination (`/managedestinations/[id]/edit`) and Edit Blog (`/manageblogs/[id]/edit`).
- **Behavior:** The file upload input is now automatically hidden during edit mode via `hideImageUpload={true}`.
- **Why:** The backend update endpoints (`PATCH /destinations/:id` and `PATCH /blogs/:id`) process JSON metadata updates only. Hiding the file picker prevents accidental re-upload attempts and guarantees existing Cloudflare R2 photos remain uncorrupted.

### 13.3 Clean Overview-First Data Tables & Compact Search

- **Standardized Search Bar:** Compact width across all management modules (`w-full sm:w-64 lg:w-72 shrink-0`) aligned with the Reviews page design.
- **Tour Services (`/tourservices`):** Route & schedule details are concise; Airport/Intercity transfers display _"Awaiting Quote (Distance Based)"_ instead of $0; Service Notes vehicle dropdowns right-aligned.
- **Reviews & Feedback (`/comments`):** Distinct handling for Website Feedback vs Tour Package reviews; official industry-standard staff reply presets.
- **Contact Inquiries (`/contact`):** Truncated messages prevent horizontal layout blowout; Inquiry Type column pulled cleanly to the left.

### 13.4 Unified Luxury Delete Modal (`AdminDeleteModal`) & Dynamic Toasts (`AdminToast`)

- **Centered Top Warning Icon:** Reusable delete modal with item preview card and loading spinner, preventing layout distortion.
- **Dynamic Width Toast:** Auto-adjusts width to notification content (`min-w-[240px]` up to `max-w-md` with `break-words`).

### 13.5 Zero Trust Enterprise Admin Authentication & Edge Route Guard

- **Edge Route Guard Protection (`src/proxy.ts` / `middleware.ts`):** Automatically blocks any unauthenticated direct URL visits and redirects to `/login?redirect=...`.
- **Light Luxury Login Portal (`/login`):** Fully integrated into the light luxury theme of the admin panel (`bg-slate-50`, crisp white cards, 256-bit encryption badge).
- **Dedicated Sign Out:** Accessible anytime from the bottom of the hover sidebar.
- **Initial Super Admin Seeding (`npm run seed:admin`):**
  - Run in the backend repository: `npm run seed:admin` to provision the primary Super Admin.
  - Reads `INITIAL_ADMIN_EMAIL` and `INITIAL_ADMIN_PASSWORD` from `.env`.
  - Default development credentials: `admin@ikisakitours.com` / `IkisakiAdmin2026!`.
- **Supabase Database Row Level Security (RLS):**
  - In the Supabase SQL Editor migration warning, always select **`Run and enable RLS`**.
  - Prevents public client keys (`anon`) from accessing `admin_users` or `admin_sessions`, while the NestJS server connects directly via PostgreSQL pool credentials with full privileges.
- **Brute Force Lockout:** 5 consecutive incorrect attempts automatically locks the account for 30 minutes (HTTP 429).

### 13.6 Enterprise Two-Factor Authentication (2FA / TOTP) Engine

- **RFC 6238 Standard:** TOTP engine implemented using Node.js built-in `crypto` for 100% serverless Vercel compatibility without ESM bundling conflicts.
- **Activation Flow (Google Authenticator / Authy):**
  1. Any staff member opens the **Admin Profile & Security Modal** (click avatar at bottom-left of sidebar).
  2. In the **Two-Factor Authentication (2FA)** section, click **Activate 2FA Security**.
  3. The system calls `POST /api/admin/auth/2fa/generate` to generate a Base32 Secret and an `otpauth://` QR Code Data URL.
  4. Scan the QR code using Google Authenticator on your mobile device.
  5. Enter the live 6-digit verification code and click **Verify & Activate** (`POST /api/admin/auth/2fa/enable`).
  6. The database stores the secret, enables `is_two_factor_enabled = true`, and logs `2FA_ENABLED` in `admin_audit_logs`.
- **Enforced Login Challenge (`POST /api/admin/auth/login`):**
  - **Step 1:** Staff member enters Email and Password.
  - **Step 2:** If `is_two_factor_enabled === true`, the server does **not** issue a JWT token. It responds with HTTP 200 `{ requiresTwoFactor: true }`.
  - **Step 3:** The frontend switches to the 2FA Challenge screen, prompting for the 6-digit Authenticator code.
  - **Step 4:** Code is verified via `totp.util.ts`. If valid, JWT access & refresh tokens are issued, `last_login_at` and `last_login_ip` are updated, and `LOGIN_SUCCESS` is logged. If invalid, returns HTTP 401.
- **Deactivation:** Disabling 2FA (`POST /api/admin/auth/2fa/disable`) requires re-entering the staff member's current account password.

### 13.7 10-Role Staff Management & Access Control Engine (RBAC - `/staff`)

- **Restricted Access:** Only `SUPER_ADMIN` can view and manage the Staff & Access Control module (`/staff`).
- **The 10 Specialized Roles:**
  1. `SUPER_ADMIN` (Executive Root / Owner — Unrestricted access across all modules).
  2. `OPERATIONS_MANAGER` (Tour Operations Director — Oversees bookings, dispatch, chauffeurs, and customer records).
  3. `PACKAGE_MANAGER` (Tour Package Lead — Authors tour packages, itineraries, pricing tiers, and media).
  4. `DESTINATION_EXPERT` (Destination Specialist — Curates Sri Lanka destinations and regional guides).
  5. `CONTENT_EDITOR` (Multilingual Content Editor — Publishes SEO travel blogs, cultural articles, and FAQs).
  6. `BOOKING_AGENT` (Tour Booking Specialist — Confirms reservations, calendars, and guest counts).
  7. `TRANSPORT_COORDINATOR` (Transport & Fleet Manager — Manages private chauffeurs, vehicle specs, and transfer rates).
  8. `CUSTOMER_SUPPORT` (Customer Support Executive — Handles web contact inquiries, FAQs, and guest messages).
  9. `REVIEW_MODERATOR` (Guest Reviews Moderator — Moderates traveler reviews and drafts official replies).
  10. `LEGAL_COMPLIANCE` (Legal & Compliance Officer — Maintains terms, privacy policies, and security audit logs).
- **Onboarding Modal (`StaffAddModal`):**
  - Balanced 2-column grid: Staff Full Name (Col 1), Email Address (Col 2), Temporary Initial Password (Col 1).
  - Auto-Generate Strong Password button produces high-entropy credentials (`Ikisaki!...`).
  - Dedicated full-width **First Sign-In Security Policy** banner informing staff of mandatory password change and 2FA setup upon initial sign-in.
  - Category filter pills (`ALL`, `Executive`, `Operations`, `Content`, `Support & Compliance`) with live counts.
  - Sleek 2-column role cards with custom icons, badge colors, and clear operational descriptions.
- **Unified Staff Role Selector (`StaffRoleDropdown`):**
  - Custom dropdown button hugging role text and chevron without ugly browser `<select>` width blowouts.
  - Floating popover with role icons, category tags, and active checkmarks.
- **Dual Display Modes:** Toggle seamlessly between dense **Table View** and responsive **Cards View**.

### 13.8 Staff Account Lifecycle & Security Guards

- **Account Suspension & Invalidation:**
  - Toggling staff status to `Suspended` (`PATCH /api/admin/staff/:id/status`) immediately revokes all active sessions for that user in `admin_sessions`.
  - Suspended staff accounts are blocked at login with HTTP 403: _"Your staff account has been suspended. Please contact your Super Administrator."_
- **Self-Suspension & Self-Deletion Safeguards:**
  - The system strictly prevents Super Admins from suspending or deleting their own account, preventing accidental lockouts.
- **Temporary Password Reset (`StaffResetPasswordModal`):**
  - Super Admin can reset any staff member's temporary password in 1 click with auto-generated secure credentials.
  - Resets automatically invalidate existing sessions, forcing the staff member to sign in fresh.
- **Unified Confirmation Modals & Dynamic Alerts:**
  - All status toggles and deletions are protected by `AdminDeleteModal` with loading states.
  - All feedback notifications are rendered exclusively through `AdminToast`.

### 13.9 Dual-Lock Route Guard & Zero-Flash Protection (`AdminShell` + `AdminAccessRestricted`)

- **Global Route Interceptor (`AdminShell.tsx`):**
  - Evaluates `isRoutePermitted(pathname, user.role)` before rendering `{children}`.
  - Eliminates the Flash of Unauthorized Content (FOUC): Unauthorized page components are never mounted into the DOM, and their data-fetching API requests are never dispatched.
- **Unified Access Restricted Screen (`AdminAccessRestricted.tsx`):**
  - Styled to match the Ikisaki Tours executive light luxury design system.
  - Displays the active staff role, target module name, authorized roles chip matrix, and a 1-click **Return to Dashboard** action.
- **Backend Route Protection (`RolesGuard`):**
  - NestJS Controllers enforce `@UseGuards(AdminAuthGuard, RolesGuard)` and `@Roles(...)`.
  - Even if a client bypasses the frontend, the backend returns HTTP 403 Forbidden, keeping the PostgreSQL database 100% secure.

### 13.10 Cloudflare R2 WebP Profile Photo Engine & Automatic Asset Cleanup

- **Automatic Client-Side WebP Conversion:** Photos uploaded in the Admin Profile modal are compressed and converted to `.webp` before sending to Cloudflare R2.
- **Cache Busting:** Avatar URLs include unique versioning timestamps so browsers update immediately upon photo changes.
- **Backend Automatic Cleanup:** When a new avatar photo replaces an existing one, the backend automatically issues a delete command to Cloudflare R2, removing the old orphaned file and keeping cloud storage clean.

### 13.11 Customer Account Suspension & Zero-Trust Defense-in-Depth

- **Real-Time Database Verification (`JwtAuthGuard`):**
  - Customer JWT tokens contain only `{ sub: user.id }`.
  - On every incoming authenticated customer request, the NestJS `JwtAuthGuard` executes a real-time Drizzle ORM query against PostgreSQL (`users` table).
  - If `hasAccess === false`, the guard immediately throws `403 Forbidden` with a standardized payload:
    ```json
    {
      "statusCode": 403,
      "error": "ACCOUNT_SUSPENDED",
      "message": "Your account access has been restricted by administration.",
      "user": {
        "id": "uuid",
        "customerReferenceId": "IKISAKI-8F42M9",
        "email": "customer@example.com",
        "firstname": "Pramod",
        "lastname": "Siriwardhana",
        "hasAccess": false
      }
    }
    ```
  - This guarantees that suspended users cannot execute actions even if they hold an unexpired JWT session token.
- **Complete Mutation Protection:**
  - `POST /api/comments` & `POST /api/comments/package-review`: Blocked with 403 `ACCOUNT_SUSPENDED`.
  - `POST /api/package-bookings`: Rejected if caller or payload email belongs to a suspended customer. Public guest bookings remain 100% open.
  - `POST /api/services/*` (Transfer, Chauffeur, Custom tours): Inquiries from suspended accounts are blocked. Public guest inquiries remain 100% open.
- **Customer Frontend Zero-Flash Lockout (`AccessGate.tsx`):**
  - Root layout wraps the application with `<AccessGate>`.
  - Synchronously inspects cached `userData` in `localStorage` from Frame 0.
  - Suspended customers cannot view any page content (even for a millisecond); they are locked onto the dark luxury `<AccessRestricted />` screen.
  - Clicking **"SIGN OUT"** cleanly purges cookies and `localStorage`, restoring public guest browsing.
- **Unauthenticated Guest Guard for `/profile`:**
  - If an unauthenticated visitor navigates directly to `/profile`, they are prompted with `<AuthRequiredModal />` or redirected to sign in, while public tour/destination pages remain completely open.

### 13.12 Branded Customer Reference ID System (`IKISAKI-XXXXXX`)

- **Clean Alphanumeric Generation (`reference-id.util.ts`):**
  - Produces high-readability 6-character codes excluding ambiguous characters (`0`, `O`, `1`, `I`), prefixed with `IKISAKI-` (e.g., `IKISAKI-8F42M9`).
- **Generation Touchpoints:**
  - Automatically issued upon standard email sign-up (`POST /api/auth/signup`).
  - Automatically issued upon Social OAuth sign-in (Google, Facebook, Instagram).
  - Automatically backfilled on the fly for legacy customer records upon sign-in or profile fetch.
- **Support & Referral Integration:**
  - Replaces raw database UUIDs on customer-facing screens.
  - Pre-fills email inquiries from the `<AccessRestricted />` screen (`mailto:info@ikisakitours.com?subject=...`).
  - Served as the foundation for future customer referral tracking and loyalty rewards.

### 13.13 UI/UX Resilience: Content-Adaptive Toast Engine & Sidebar Navigation Auto-Centering

- **Content-Adaptive Dynamic Toast Notifications (`AdminToast.tsx`):**
  - Toast width smoothly adjusts according to message content (`w-auto max-w-[min(52rem,calc(100vw-3rem))]`) without forced fixed minimums or artificial width caps.
  - Standard messages under 95 characters remain strictly on a single line (`whitespace-nowrap max-sm:whitespace-normal`), preventing awkward single-word wrapping onto line 2 (e.g. `code.`).
  - Maintains compact height (`py-2`), standard crisp font sizing (`text-[11px] sm:text-xs font-semibold`), and length-scaled display duration (4.5s to 10s).
- **Sidebar Isolated Smooth Navigation (`Sidebar.tsx`):**
  - Scoped scrolling via `navRef.current.scrollTo(...)` strictly confines scroll movement to the sidebar navigation container, preventing accidental main page/window scrolling.
  - **Bounded Nearest-Edge Auto-Scroll**: `scrollToActiveItem` uses smart nearest-edge bounded scrolling (~16px margin) so bottom items like `Admin Manual Guide` rest naturally right at the visible guideline above the user profile card without excessive upward overshooting.
  - **Clean Bottom Spacing**: Streamlined bottom padding from an excessive 256px void (`pb-64`) down to a clean `pb-6` (24px) margin, ensuring the navigation seamlessly meets the profile card without dead space.
  - **Brand Header Direct Dashboard Link**: Clicking the brand icon badge (`IT`) or `IKISAKI TOURS Admin Panel` in the sidebar header instantly navigates to `/dashboard` across both collapsed and expanded states.
  - Hover auto-scroll (`onMouseEnter` with 180ms delay) automatically and smoothly glides the sidebar to the currently active page when expanding the navigation.

### 13.14 Customer Two-Factor Authentication (2FA / RFC 6238 TOTP) Architecture

- **Customer Account Protection:**
  - Registered travelers can activate Google Authenticator / Authy from their Profile Security settings.
  - Activation endpoints: `POST /api/auth/2fa/generate` produces an `otpauth://` QR Code Data URL and Base32 setup key; `POST /api/auth/2fa/enable` verifies the 6-digit TOTP code and commits `is_two_factor_enabled = true`.
- **Two-Step Login Challenge (`POST /api/auth/login`):**
  - If a customer with 2FA enabled submits their email and password, the server responds with `{ requiresTwoFactor: true }` without issuing JWT access tokens or session cookies.
  - The customer frontend seamlessly transitions to the 2FA Challenge screen, prompting for the 6-digit TOTP code before granting authentication.
- **Admin Panel Visibility:**
  - Customer 2FA status is surfaced directly in the `/users` table and card views with a teal `2FA` shield badge for operational awareness.

### 13.15 Session Timeout Interceptor, 401 Recovery Modal & Return URL Navigation

- **3-Hour Token Expiration & Global 401 Interception:**
  - Administrative JWT tokens are active for 3 hours (`exp` timestamp check) so staff can conduct extensive operations without abrupt session cutoffs.
  - API interceptors in `api-client.ts`, `auth.service.ts`, and `service-notes.service.ts` catch HTTP 401 responses and dispatch a centralized `admin:session-expired` event.
- **Background Scroll Locking & Executive Recovery Modal:**
  - When the Session Expired modal is open, background page scrolling is locked (`document.body.style.overflow = "hidden"`), preserving user position and context.
  - Sized comfortably with an executive width (`max-w-lg`) and centered action button.
  - Clicking **"Sign In Again"** purges expired tokens and preserves the active route (`/login?expired=true&redirect=<target>`).
  - Upon successful credentials and 2FA authentication, the system immediately returns the administrator directly to their in-progress workspace without getting stuck.

### 13.16 Cloudflare R2 Automatic Orphaned Asset Cleanup

- **Automatic Image Pruning:**
  - When a customer or admin replaces their profile avatar or deletes their account, the backend automatically issues an asynchronous S3/R2 `DeleteObjectCommand` to Cloudflare R2.
  - External OAuth avatars (Google `lh3.googleusercontent.com` and Facebook `graph.facebook.com`) are automatically preserved and never targeted for deletion.
  - Prevents orphaned image accumulation, keeping Cloudflare R2 storage clutter-free.

### 13.17 Admin Profile & Security Modal Ergonomics, Centered Notifications & 2FA Password Verification

- **Centered Content-Adaptive Notifications (`AdminSecurityModal.tsx`):**
  - Feedback toasts (`profileMsg`, `passwordMsg`, `twoFactorMsg`) automatically scale to message length (`w-fit max-w-md mx-auto`), horizontally centered with backdrop blur, dismiss (`X`) button, and auto-dismiss after 4.5 seconds.
  - Discarding manual dismissal fatigue: alerts disappear smoothly after 4.5 seconds so staff can continue editing without clutter.
- **Centered Manual Setup Key (2FA TOTP):**
  - The Base32 setup key container auto-adjusts its width (`w-fit max-w-full mx-auto`), features responsive horizontal scrolling, and includes a 1-click clipboard copy button.
- **Responsive Field Width Constraints:**
  - Form fields (`Administrator Display Name`, `Staff Email Address`, `Current Password`, `New Password`, `Confirm Password`, and `2FA disable password`) are ergonomically constrained (`max-w-sm sm:max-w-[340px]`), preventing awkward full-width stretching on large screens.
- **High-Assurance 2FA Deactivation:**
  - Disabling 2FA strictly requires entering the administrator's current account password, protecting staff accounts against unauthorized physical or browser takeovers.

### 13.18 Login UX Resilience: Single-Line Session Timeout Notice & 3-Hour Expiry Policy

- **Concise Single-Line Timeout Banner:**
  - Replaced bulky multiline warning banners with the concise `"Session expired. Please sign in again."` notice.
  - Guarantees zero text truncation, zero single-word wrapping, and clean presentation on both mobile and desktop viewports.
- **Footer Session Indicator:**
  - Accurately displays `Session: 3-Hour Expiry` matching the NestJS backend JWT session duration (`expiresIn: '3h'`).

### 13.19 Transfer Services Dynamic Notes & Multi-Table Operations Standardization

- **Dynamic Service Notes (`/servicenotes`):**
  - Centralized management of Transfer Service vehicle specifications, maximum passenger capacities, luggage allowances, and airport pickup (BIA) guidelines.
  - Localized in English and Japanese with real-time validation and reactive updates to the customer booking forms.
- **Standardized Administrative Management Tables:**
  - All operational tables (`/tours`, `/tourservices`, `/managepackages`, `/managefaqs`, `/users`) share standardized KPI summary bars (`BookingsSummaryBar`, `TourServicesSummaryBar`, `PackagesSummaryBar`, `FaqSummaryBar`, `UsersSummaryBar`) with real-time metrics, active filter pills, and unified `AdminDeleteModal` confirmation guards.

### 13.20 Offline-Resilient Multilingual Form Auto-Save & Crash Recovery Engine

- **Comprehensive 7-Form Integration:**
  - Universal background protection across all authoring and edit forms: Tour Packages (`/addpackage`, `/managepackages`), Destinations (`/destinations`, `/managedestinations/[id]/edit`), Blogs (`/blogs`, `/manageblogs/[id]/edit`), FAQs (`/faqs`, `/managefaqs/[id]/edit`), Service Pricing (`/servicepricing`), Service Notes (`/servicenotes`), and Legal Documents (`/legaldocs`).
- **Zero Data Loss on Crash or Sudden Power Cut:**
  - Debounced 800ms auto-save safely writes every field into browser `localStorage`. Laptop battery dying, sudden power outage, or tab crashes will not cause loss of typed descriptions, pricing tiers, or multilingual translations.
- **Synchronous Edit Baseline Protection:**
  - Edit forms initialize directly from existing database records synchronously, preventing false dirty states or accidental overwriting of stored drafts on page mount.
- **Unbreakable Live Status Pill (`Draft Protected`):**
  - Anchored at bottom-right with inline non-wrapping styles (`whiteSpace: "nowrap"`, `flexShrink: 0`, `width: "max-content"`). Displays real-time save status and live timestamp without awkward word breaking, alongside a 1-click `Save Draft Now` button.
- **Top-Right Navigation Guard Modal:**
  - Accidental sidebar navigation or back button clicks trigger an in-app confirmation card ("Leave & Keep Draft" or "Stay on Page") instead of disruptive native browser dialogs.
- **1-Click Draft Restoration & Automatic Cleanup:**
  - Reopening any form with an unsaved draft displays a bottom-right amber card with **Restore** (reloads all languages, highlights, and custom URLs) and **No Need** (discards draft).
  - Successful form publish or update automatically invokes `clearDraft()` to keep browser storage clean.

---

## 14. Media Ordering & Error Reference Guide

### 14.1 Drag & Drop Photo Reordering (Packages, Blogs & Destinations)

- **Reorder Photos Without Deleting or Re-Cropping:**
  - Across **Add/Edit Tour Packages**, **Add/Edit Blogs**, and **Add/Edit Destinations**, you no longer need to delete and re-upload photos if they were added in the wrong order.
  - Simply click and drag any photo card left, right, up, or down and drop it into the position you want.
- **Instant Cover / Hero Selection (`#1`):**
  - Each photo displays its position badge (`#1`, `#2`, `#3`, etc.). Moving any photo into the **#1** spot immediately sets it as the main **Cover / Hero** image for website cards and banners.
- **Mix Saved & New Photos While Editing:**
  - When editing an existing package, blog, or destination, previously saved photos and newly added photos appear together in one list. You can freely drag a brand-new photo into the **#1** Cover/Hero spot even ahead of older saved photos.
- **Safe Re-Cropping:**
  - Clicking the crop button on a newly added photo lets you adjust its framing right in its current spot. If you press **Cancel**, the photo stays safely in place without being removed.

### 14.2 Error Reference Codes in Admin Alerts

- **Clear Messages + Reference Number (`Ref: ERR-...`):**
  - Whenever an unexpected error occurs while saving or loading data, the red alert popup shows a clear, easy-to-read explanation for staff along with a short reference code at the end (for example, `(Ref: ERR-004FB3FE)`).
  - If you ever run into an issue you cannot resolve, simply note or share that short `ERR-...` reference code with the Super Admin so they can look up the exact cause right away.

### 14.3 Developer Error Logs Page (`/error-logs`, Super Admin Only)

- **Super Admin Exclusive Access:**
  - Only the **Super Admin** can see **Developer Error Logs** in the left sidebar and open `/error-logs`. Regular staff and managers do not see this section.
- **Live Summary & Quick Filtering:**
  - Shows four summary cards at the top: **Total Errors**, **Unresolved**, **Critical Unresolved**, and **Last 24h**.
  - Includes a search box (search by reference ID, page path, or message) alongside filters for **Severity**, **Action Type**, and **Status** (`Unresolved`, `Resolved`, or `All`), plus **Refresh** and **Clear Resolved** buttons.
- **Click-to-Inspect Details & Resolution:**
  - Clicking any row opens a full details window showing what the admin saw on screen, the full error details, who triggered it, and one-click copy buttons.
  - Once an issue is fixed, the Super Admin can click **Mark as Resolved** (or **Reopen** if needed), and use **Clear Resolved** to clean up finished entries.

---

_Maintained by **Two2Flod** for **Ikisaki Tours** (`www.ikisakitours.com`)._
