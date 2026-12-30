# Smart Apply – Job Autofill

**One profile. Multiple applications.**

Smart Apply is a browser extension designed to simplify job application forms. Save your personal information once, review detected form fields, and fill them with a single click.

**Supported browsers:** Google Chrome, Microsoft Edge, and Brave.

---

## 1. Table of Contents

1. Why Smart Apply?
2. Features
3. How It Works
4. Installation
5. How to Use
6. Managing Profiles
7. Saved Fields
8. Project Structure
9. For Developers
10. Permissions
11. Privacy and Security
12. Troubleshooting
13. Limitations
14. Roadmap
15. Contributing
16. License

---

## 2. Why Smart Apply?

Job applicants in Bangladesh often need to enter the same information repeatedly, including:

- Personal information in English and Bangla.
- Present and permanent addresses.
- Educational qualifications and examination results.
- Photographs and signatures.

Smart Apply allows users to save this information in separate profiles and reuse it when completing job application forms.

It is also useful for people who assist multiple applicants with their applications.

---

## 3. Features

- **Multiple Applicant Profiles:** Create separate profiles for different applicants.
- **Bilingual Information:** Store personal details in English and Bangla.
- **Address Management:** Save present and permanent addresses.
- **Educational Records:** Store SSC, HSC, Graduation, and Master's information.
- **Image Resizing:** Resize photographs to 300×300 pixels and signatures to 300×80 pixels in JPG format.
- **Form Field Detection:** Identify form fields using their labels and attributes.
- **Review Before Autofill:** Review detected field matches before filling.
- **Local Data Storage:** Keep encrypted profile data on your computer.

---

## 4. How It Works

1. Create an applicant profile.
2. Enter and save the applicant's information.
3. Open a job application website.
4. Open Smart Apply and select the applicant profile.
5. Click **Scan This Page**.
6. Review the detected fields and their proposed matches.
7. Untick any fields you do not want to fill.
8. Click **Fill Ticked Fields**.
9. Review the completed application form.
10. Submit the application manually.

**Important:** Smart Apply does not automatically submit job applications.

---

## 5. Installation

### Step 1: Download the Project

1. Visit the GitHub repository.
2. Click the **Code** button.
3. Select **Download ZIP**.
4. Extract the downloaded ZIP file.
5. Keep the extracted project folder in a safe location.

**GitHub Repository:**  
https://github.com/tmsohan/smart-apply-browser-extension

### Step 2: Open the Browser Extension Page

| Browser | Extension Address |
|---|---|
| Google Chrome | `chrome://extensions/` |
| Microsoft Edge | `edge://extensions/` |
| Brave | `brave://extensions/` |

### Step 3: Load the Extension

1. Enable **Developer mode**.
2. Click **Load unpacked**.
3. Select the folder containing `manifest.json`.
4. Find Smart Apply in your browser's extension toolbar.
5. Pin the extension for convenient access.

---

## 6. How to Use

### 6.1 First-Time Setup

1. Click the Smart Apply extension icon.
2. Create a master password containing at least 8 characters.
3. Click **Unlock or Create**.
4. Open each profile section.
5. Enter the applicant's information.
6. Open the Photo and Signature section.
7. Select the required image files.

**Important:** Remember your master password. It cannot be recovered if lost.

### 6.2 Filling Out a Job Application Form

1. Open the job application webpage.
2. Click the Smart Apply extension icon.
3. Enter your master password.
4. Select the applicant profile.
5. Click **Scan This Page**.
6. Review the detected field matches.
7. Select or deselect the fields you want to fill.
8. Click **Fill Ticked Fields**.
9. Review the completed form.

If additional fields appear dynamically, scan the page again.

For multi-page applications, repeat the scanning and filling process on each page.

### 6.3 Managing Applicant Profiles

| Action | Description |
|---|---|
| New | Create a new applicant profile. |
| Delete | Delete the selected profile. Requires two clicks. |
| Copy Present Address | Copy the present address into the permanent address section. |
| Erase All Data | Delete all saved data. Requires two clicks. |

### 6.4 Testing Safely

The project includes `smart_apply_application_demo.html`, a practice form for testing the extension.

1. Open the extension's **Details** page.
2. Enable **Allow access to file URLs**.
3. Open `smart_apply_application_demo.html` in your browser.
4. Use fake applicant information to test autofill.

Never use real applicant information when testing.

### 6.5 Updating the Extension

1. Replace the old project files with the updated files.
2. Open your browser's extension management page.
3. Click the extension's **Reload** icon.
4. Refresh the job application webpage.

---

## 7. Saved Fields

| Section | Supported Fields |
|---|---|
| Personal Information | Name, father's and mother's names in English and Bangla, date of birth, gender, nationality, religion, NID, birth registration, passport, marital status, spouse information, mobile number, email, blood group, quota, and departmental status. |
| Present and Permanent Address | Care of, village, road, house, district, upazila/thana, post office, and postal code. |
| Education | SSC, HSC, Graduation, and Master's examination details, board/university, roll number, registration number, result, subject/group, passing year, and course duration. |
| Images | Photograph: 300×300 pixels, up to 100 KB. Signature: 300×80 pixels, up to 60 KB. |

---

## 8. Project Structure

| File | Purpose |
|---|---|
| `manifest.json` | Extension name, version, and permissions. |
| `popup.html` | Layout of the extension popup. |
| `popup.js` | Profile management, encryption, image resizing, and popup functionality. |
| `content.js` | Detects form fields, matches profile information, and fills fields. |
| `smart_apply_application_demo.html` | Practice form for testing autofill functionality. |
| `README.md` | Project documentation. |
| `LICENSE` | MIT License information. |

---

## 9. For Developers

Smart Apply is developed using:

- HTML
- CSS
- JavaScript
- Chrome Extension Manifest V3
- Web Crypto API

**No build process is required for the current version.**

### Clone the Repository

```bash
git clone https://github.com/tmsohan/smart-apply-browser-extension.git

cd smart-apply-browser-extension
```

### Load the Extension

1. Open your browser's extension management page.
2. Enable Developer mode.
3. Click Load unpacked.
4. Select the cloned project folder containing `manifest.json`.

After editing a source file, click the Reload icon on the extension management page and refresh the application webpage.

---

## 10. Permissions

| Permission | Purpose |
|---|---|
| `storage` | Store encrypted applicant profiles. |
| `activeTab` | Access the current browser tab when the extension is used. |
| `scripting` | Detect and fill form fields on the active tab. |

---

## 11. Privacy and Security

Smart Apply is designed with privacy in mind.

- Applicant profiles are encrypted using AES-GCM.
- Profile data is stored locally on the user's computer.
- The extension does not send applicant information to an external server.
- Closing the popup locks the extension.
- The extension does not automatically submit forms.
- It does not solve CAPTCHAs or handle OTP verification.
- Removing the extension deletes its locally stored data.

**Security Reminder:** Never upload real applicant documents, photographs, signatures, NID information, or other sensitive personal data to GitHub.

---

## 12. Troubleshooting

| Problem | Possible Solution |
|---|---|
| This page cannot be scanned. | Some browser and protected pages restrict extension access. For local HTML files, enable Allow access to file URLs. |
| No matching fields found. | Check that the selected profile contains information. The website may use unusual field names. |
| A dropdown is not filled. | Ensure the saved value exactly matches an available dropdown option. |
| Upazila or newly appearing fields remain empty. | Scan the page again and repeat the autofill process. |
| Photograph is rejected. | Check the website's image requirements, including dimensions, file size, and format. |
| Changes do not appear. | Reload the extension and refresh the application webpage. |
| Master password is forgotten. | The password cannot be recovered. Removing the extension and reinstalling it will require you to create a new profile and enter your information again. |

---

## 13. Limitations

Smart Apply is an early-stage project. Some limitations include:

- Some websites may contain fields that cannot be detected or matched correctly.
- Dropdown values must match the website's available options.
- Job experience and additional document management are not included.
- Application history and profile backup are not currently included.
- Forms embedded inside frames are not supported in the current version.

---

## 14. Roadmap

Planned improvements include:

1. Profile import and export functionality.
2. Application history management.
3. Support for multiple additional educational records.
4. Bangla user interface.
5. Site-specific support for more job portals.
6. Automated testing.
7. Improved form detection and field matching.

---

## 15. Contributing

Contributions are welcome!

To contribute:

1. Fork this repository.
2. Create a new branch for your changes.
3. Make your changes.
4. Test the extension using fake applicant information only.
5. Open a Pull Request.
6. Describe the changes and improvements you have made.

### Reporting Issues

To report a problem, open a GitHub Issue and include:

- The website where the problem occurred.
- The affected field name.
- A clear description of the problem.

Remove all personal information from screenshots before uploading them.

---

## 16. License

This project is licensed under the **MIT License**.

See the `LICENSE` file for more information.

---

**Developed by TM Sohan**

GitHub: https://github.com/tmsohan

















# Smart Apply – Job Autofill

**একটি প্রোফাইল। একাধিক চাকরির আবেদন।**

Smart Apply একটি ব্রাউজার এক্সটেনশন, যা চাকরির আবেদন ফরম পূরণ করার কাজ সহজ করে। একবার নিজের তথ্য সংরক্ষণ করুন, ফরমের শনাক্ত করা ফিল্ডগুলো যাচাই করুন এবং এক ক্লিকেই তথ্য পূরণ করুন।

**সমর্থিত ব্রাউজার:** Google Chrome, Microsoft Edge এবং Brave।

---

## ১. সূচিপত্র

১. কেন Smart Apply?
২. প্রধান বৈশিষ্ট্য
৩. যেভাবে কাজ করে
৪. ইনস্টলেশন
৫. ব্যবহারবিধি
৬. প্রোফাইল পরিচালনা
৭. সংরক্ষিত তথ্য
৮. প্রজেক্টের ফোল্ডার ও ফাইল
৯. ডেভেলপারদের জন্য
১০. প্রয়োজনীয় Permissions
১১. গোপনীয়তা ও নিরাপত্তা
১২. সমস্যা ও সমাধান
১৩. সীমাবদ্ধতা
১৪. ভবিষ্যৎ পরিকল্পনা
১৫. অবদান রাখার নিয়ম
১৬. লাইসেন্স

---

## ২. কেন Smart Apply?

বাংলাদেশে চাকরির আবেদনকারীদের প্রায়ই একই তথ্য বারবার লিখতে হয়। যেমন:

- ইংরেজি ও বাংলায় ব্যক্তিগত তথ্য।
- বর্তমান ও স্থায়ী ঠিকানা।
- শিক্ষাগত যোগ্যতা এবং পরীক্ষার ফলাফল।
- ছবি ও স্বাক্ষর।

Smart Apply ব্যবহারকারীদের এসব তথ্য আলাদা প্রোফাইলে সংরক্ষণ করতে এবং বিভিন্ন চাকরির আবেদন ফরমে পুনরায় ব্যবহার করতে সাহায্য করে।

যারা একাধিক আবেদনকারীর চাকরির আবেদন করতে সহায়তা করেন, তাদের জন্যও এটি উপযোগী।

---

## ৩. প্রধান বৈশিষ্ট্য

- **একাধিক আবেদনকারীর প্রোফাইল:** বিভিন্ন আবেদনকারীর জন্য আলাদা প্রোফাইল তৈরি করা যায়।
- **দ্বিভাষিক তথ্য:** বাংলা ও ইংরেজিতে ব্যক্তিগত তথ্য সংরক্ষণ করা যায়।
- **ঠিকানা ব্যবস্থাপনা:** বর্তমান ও স্থায়ী ঠিকানা সংরক্ষণ করা যায়।
- **শিক্ষাগত তথ্য:** SSC, HSC, Graduation এবং Master's-এর তথ্য সংরক্ষণ করা যায়।
- **ছবি রিসাইজ:** ছবি ৩০০×৩০০ পিক্সেল এবং স্বাক্ষর ৩০০×৮০ পিক্সেলে JPG ফরম্যাটে রিসাইজ করা যায়।
- **ফরম শনাক্তকরণ:** ফরমের Label এবং অন্যান্য Attribute ব্যবহার করে ইনপুট ফিল্ড শনাক্ত করে।
- **Autofill-এর আগে যাচাই:** তথ্য পূরণের আগে শনাক্ত করা ফিল্ড ও তথ্যের মিল যাচাই করা যায়।
- **লোকাল ডেটা সংরক্ষণ:** এনক্রিপ্ট করা প্রোফাইলের তথ্য নিজের কম্পিউটারে রাখা হয়।

---

## ৪. যেভাবে কাজ করে

১. একটি আবেদনকারীর প্রোফাইল তৈরি করুন।

২. আবেদনকারীর প্রয়োজনীয় তথ্য লিখে সংরক্ষণ করুন।

৩. চাকরির আবেদন ওয়েবসাইট খুলুন।

৪. Smart Apply চালু করে আবেদনকারীর প্রোফাইল নির্বাচন করুন।

৫. **Scan This Page** বাটনে ক্লিক করুন।

৬. শনাক্ত করা ফিল্ড এবং প্রস্তাবিত তথ্যের মিল যাচাই করুন।

৭. যেসব ফিল্ড পূরণ করতে চান না, সেগুলোর টিক চিহ্ন তুলে দিন।

৮. **Fill Ticked Fields** বাটনে ক্লিক করুন।

৯. পূরণ করা আবেদন ফরম যাচাই করুন।

১০. নিজে ম্যানুয়ালি আবেদন Submit করুন।

**গুরুত্বপূর্ণ:** Smart Apply স্বয়ংক্রিয়ভাবে চাকরির আবেদন Submit করে না।

---

## ৫. ইনস্টলেশন

### ধাপ ১: প্রজেক্ট ডাউনলোড

১. GitHub Repository-তে প্রবেশ করুন।

২. **Code** বাটনে ক্লিক করুন।

৩. **Download ZIP** নির্বাচন করুন।

৪. ডাউনলোড করা ZIP ফাইল Extract করুন।

৫. Extract করা Project Folder নিরাপদ স্থানে রাখুন।

**GitHub Repository:**  
https://github.com/tmsohan/smart-apply-browser-extension

### ধাপ ২: ব্রাউজারের Extension Page খুলুন

| ব্রাউজার | Extension Address |
|---|---|
| Google Chrome | `chrome://extensions/` |
| Microsoft Edge | `edge://extensions/` |
| Brave | `brave://extensions/` |

### ধাপ ৩: Extension Load করুন

১. **Developer mode** চালু করুন।

২. **Load unpacked** বাটনে ক্লিক করুন।

৩. যে ফোল্ডারে `manifest.json` রয়েছে সেটি নির্বাচন করুন।

৪. ব্রাউজারের Extension Toolbar-এ Smart Apply খুঁজে বের করুন।

৫. সহজে ব্যবহারের জন্য Extension-টি Pin করুন।

---

## ৬. ব্যবহারবিধি

### ৬.১ প্রথমবার ব্যবহার

১. Smart Apply Extension আইকনে ক্লিক করুন।

২. কমপক্ষে ৮ অক্ষরের একটি Master Password তৈরি করুন।

৩. **Unlock or Create** বাটনে ক্লিক করুন।

৪. প্রতিটি Section খুলে আবেদনকারীর তথ্য লিখুন।

৫. Photo and Signature Section-এ গিয়ে প্রয়োজনীয় ছবি নির্বাচন করুন।

**গুরুত্বপূর্ণ:** Master Password মনে রাখুন। পাসওয়ার্ড ভুলে গেলে এটি পুনরুদ্ধার করা যাবে না।

### ৬.২ চাকরির আবেদন ফরম পূরণ

১. চাকরির আবেদন ওয়েবপেজ খুলুন।

২. Smart Apply Extension আইকনে ক্লিক করুন।

৩. Master Password লিখুন।

৪. আবেদনকারীর প্রোফাইল নির্বাচন করুন।

৫. **Scan This Page** বাটনে ক্লিক করুন।

৬. শনাক্ত করা ফিল্ড এবং তথ্যের মিল যাচাই করুন।

৭. যেসব ফিল্ড পূরণ করতে চান, সেগুলো নির্বাচন করুন।

৮. **Fill Ticked Fields** বাটনে ক্লিক করুন।

৯. পূরণ করা আবেদন ফরম যাচাই করুন।

ওয়েবসাইটে নতুন ফিল্ড Dynamicভাবে যুক্ত হলে আবার Scan করুন।

একাধিক পৃষ্ঠার আবেদন ফরমের ক্ষেত্রে প্রতিটি পৃষ্ঠায় একই প্রক্রিয়া অনুসরণ করুন।

### ৬.৩ আবেদনকারীর প্রোফাইল পরিচালনা

| অপশন | কাজ |
|---|---|
| New | নতুন আবেদনকারীর প্রোফাইল তৈরি করে। |
| Delete | নির্বাচিত প্রোফাইল মুছে দেয়। দুইবার ক্লিক করতে হয়। |
| Copy Present Address | বর্তমান ঠিকানা স্থায়ী ঠিকানা অংশে কপি করে। |
| Erase All Data | সংরক্ষিত সব তথ্য মুছে দেয়। দুইবার ক্লিক করতে হয়। |

### ৬.৪ নিরাপদে পরীক্ষা করা

প্রজেক্টের সঙ্গে `smart_apply_application_demo.html` নামে একটি Practice Form রয়েছে।

১. Extension-এর **Details** পেজ খুলুন।

২. **Allow access to file URLs** চালু করুন।

৩. ব্রাউজারে `smart_apply_application_demo.html` খুলুন।

৪. পরীক্ষার জন্য কাল্পনিক আবেদনকারীর তথ্য ব্যবহার করুন।

পরীক্ষার সময় কখনো প্রকৃত আবেদনকারীর ব্যক্তিগত তথ্য ব্যবহার করবেন না।

### ৬.৫ Extension আপডেট

১. পুরোনো Project Files-এর পরিবর্তে নতুন ফাইলগুলো রাখুন।

২. ব্রাউজারের Extension Management Page খুলুন।

৩. Extension-এর **Reload** আইকনে ক্লিক করুন।

৪. চাকরির আবেদন ওয়েবপেজ Refresh করুন।

---

## ৭. সংরক্ষিত তথ্য

| বিভাগ | সংরক্ষণযোগ্য তথ্য |
|---|---|
| ব্যক্তিগত তথ্য | নাম, পিতা-মাতার নাম বাংলা ও ইংরেজিতে, জন্মতারিখ, লিঙ্গ, জাতীয়তা, ধর্ম, NID, জন্মনিবন্ধন, পাসপোর্ট, বৈবাহিক অবস্থা, স্বামী/স্ত্রীর তথ্য, মোবাইল নম্বর, ইমেইল, রক্তের গ্রুপ, কোটা এবং বিভাগীয় প্রার্থী-সংক্রান্ত তথ্য। |
| বর্তমান ও স্থায়ী ঠিকানা | কেয়ার অব, গ্রাম, রোড, বাড়ি, জেলা, উপজেলা/থানা, পোস্ট অফিস এবং পোস্ট কোড। |
| শিক্ষাগত যোগ্যতা | SSC, HSC, Graduation এবং Master's পরীক্ষার তথ্য, বোর্ড/বিশ্ববিদ্যালয়, রোল নম্বর, রেজিস্ট্রেশন নম্বর, ফলাফল, বিষয়/গ্রুপ, পাসের বছর এবং কোর্সের মেয়াদ। |
| ছবি | ছবি: ৩০০×৩০০ পিক্সেল, সর্বোচ্চ ১০০ KB। স্বাক্ষর: ৩০০×৮০ পিক্সেল, সর্বোচ্চ ৬০ KB। |

---

## ৮. প্রজেক্টের ফোল্ডার ও ফাইল

| ফাইল | কাজ |
|---|---|
| `manifest.json` | Extension-এর নাম, ভার্সন এবং Permissions নির্ধারণ করে। |
| `popup.html` | Extension Popup-এর Layout তৈরি করে। |
| `popup.js` | প্রোফাইল ব্যবস্থাপনা, এনক্রিপশন, ছবি রিসাইজ এবং Popup-এর কার্যক্রম পরিচালনা করে। |
| `content.js` | ফরমের ফিল্ড শনাক্ত করে, প্রোফাইলের তথ্যের সঙ্গে মিলিয়ে পূরণ করে। |
| `smart_apply_application_demo.html` | Autofill পরীক্ষা করার Practice Form। |
| `README.md` | প্রজেক্টের ডকুমেন্টেশন। |
| `LICENSE` | MIT License-এর তথ্য। |

---

## ৯. ডেভেলপারদের জন্য

Smart Apply তৈরি করা হয়েছে:

- HTML
- CSS
- JavaScript
- Chrome Extension Manifest V3
- Web Crypto API

**বর্তমান ভার্সন ব্যবহারের জন্য কোনো Build Process প্রয়োজন নেই।**

### Repository Clone করুন

```bash
git clone https://github.com/tmsohan/smart-apply-browser-extension.git

cd smart-apply-browser-extension
```

### Extension Load করুন

১. ব্রাউজারের Extension Management Page খুলুন।

২. Developer mode চালু করুন।

৩. Load unpacked-এ ক্লিক করুন।

৪. `manifest.json` থাকা Project Folder নির্বাচন করুন।

কোনো Source File পরিবর্তন করার পর Extension Management Page থেকে Reload আইকনে ক্লিক করুন এবং আবেদন ওয়েবপেজ Refresh করুন।

---

## ১০. প্রয়োজনীয় Permissions

| Permission | ব্যবহারের কারণ |
|---|---|
| `storage` | এনক্রিপ্ট করা আবেদনকারীর প্রোফাইল সংরক্ষণ। |
| `activeTab` | Extension ব্যবহার করার সময় বর্তমান Browser Tab-এ প্রবেশাধিকার। |
| `scripting` | বর্তমান Tab-এর ফরম শনাক্ত ও পূরণ করা। |

---

## ১১. গোপনীয়তা ও নিরাপত্তা

Smart Apply-তে ব্যবহারকারীর তথ্যের গোপনীয়তা ও নিরাপত্তাকে গুরুত্ব দেওয়া হয়েছে।

- আবেদনকারীর প্রোফাইল AES-GCM পদ্ধতিতে এনক্রিপ্ট করা হয়।
- প্রোফাইলের তথ্য ব্যবহারকারীর কম্পিউটারে লোকালি সংরক্ষিত থাকে।
- Extension কোনো বাহ্যিক সার্ভারে আবেদনকারীর তথ্য পাঠায় না।
- Popup বন্ধ করলে Extension লক হয়ে যায়।
- Extension স্বয়ংক্রিয়ভাবে আবেদন Submit করে না।
- এটি CAPTCHA সমাধান করে না এবং OTP পরিচালনা করে না।
- Extension সরিয়ে ফেললে লোকালি সংরক্ষিত তথ্য মুছে যায়।

**নিরাপত্তা সতর্কতা:** প্রকৃত আবেদনকারীর ডকুমেন্ট, ছবি, স্বাক্ষর, NID অথবা অন্য কোনো সংবেদনশীল ব্যক্তিগত তথ্য কখনো GitHub-এ Upload করবেন না।

---

## ১২. সমস্যা ও সমাধান

| সমস্যা | সম্ভাব্য সমাধান |
|---|---|
| This page cannot be scanned. | কিছু Browser এবং Protected Page Extension Access সীমিত করে। Local HTML File-এর জন্য Allow access to file URLs চালু করুন। |
| No matching fields found. | নির্বাচিত Profile-এ তথ্য আছে কি না যাচাই করুন। ওয়েবসাইটে অস্বাভাবিক Field Name থাকতে পারে। |
| Dropdown পূরণ হচ্ছে না। | সংরক্ষিত তথ্য Dropdown-এর অপশনের সঙ্গে হুবহু মিলছে কি না দেখুন। |
| উপজেলা অথবা নতুন Field খালি থাকছে। | আবার Scan করে Autofill প্রক্রিয়া চালান। |
| ছবি গ্রহণ করছে না। | ওয়েবসাইটের ছবির মাপ, ফাইল সাইজ এবং ফরম্যাটের শর্ত যাচাই করুন। |
| পরিবর্তন দেখা যাচ্ছে না। | Extension Reload করে আবেদন ওয়েবপেজ Refresh করুন। |
| Master Password ভুলে গেছেন। | পাসওয়ার্ড পুনরুদ্ধার করা যায় না। Extension সরিয়ে আবার Install করলে নতুন Profile তৈরি করে তথ্য পুনরায় দিতে হবে। |

---

## ১৩. সীমাবদ্ধতা

Smart Apply এখনো প্রাথমিক পর্যায়ের একটি প্রজেক্ট।

বর্তমান সীমাবদ্ধতাগুলো হলো:

- কিছু ওয়েবসাইটের ফিল্ড সঠিকভাবে শনাক্ত বা Match করা সম্ভব নাও হতে পারে।
- Dropdown-এর তথ্য ওয়েবসাইটের অপশনের সঙ্গে মিলতে হবে।
- চাকরির অভিজ্ঞতা এবং অতিরিক্ত ডকুমেন্ট ব্যবস্থাপনা এখনো যুক্ত হয়নি।
- আবেদন ইতিহাস এবং Profile Backup বর্তমানে অন্তর্ভুক্ত নেই।
- Frame-এর ভেতরে থাকা Form বর্তমান ভার্সনে সমর্থিত নয়।

---

## ১৪. ভবিষ্যৎ পরিকল্পনা

পরবর্তী ভার্সনগুলোতে যেসব সুবিধা যুক্ত করার পরিকল্পনা রয়েছে:

১. Profile Import এবং Export সুবিধা।

২. Application History Management।

৩. একাধিক অতিরিক্ত শিক্ষাগত রেকর্ড সংরক্ষণ।

৪. বাংলা User Interface।

৫. আরও বেশি Job Portal-এর জন্য Site-specific Support।

৬. Automated Testing।

৭. উন্নত Form Detection এবং Field Matching।

---

## ১৫. অবদান রাখার নিয়ম

Smart Apply প্রজেক্টের উন্নয়নে সবার অবদান স্বাগত!

অবদান রাখতে:

১. Repository Fork করুন।

২. পরিবর্তনের জন্য নতুন Branch তৈরি করুন।

৩. প্রয়োজনীয় পরিবর্তন করুন।

৪. শুধু কাল্পনিক আবেদনকারীর তথ্য ব্যবহার করে Extension পরীক্ষা করুন।

৫. Pull Request তৈরি করুন।

৬. কী পরিবর্তন করেছেন এবং কী উন্নতি করেছেন তা লিখুন।

### সমস্যা রিপোর্ট করা

কোনো সমস্যা হলে GitHub Issue তৈরি করুন এবং উল্লেখ করুন:

- কোন ওয়েবসাইটে সমস্যা হয়েছে।
- কোন Field-এ সমস্যা হয়েছে।
- সমস্যাটির বিস্তারিত বিবরণ।

Screenshot আপলোড করার আগে সব ব্যক্তিগত তথ্য মুছে ফেলুন।

---

## ১৬. লাইসেন্স

এই প্রজেক্টটি **MIT License**-এর অধীনে প্রকাশিত।

বিস্তারিত জানতে `LICENSE` ফাইল দেখুন।

---

**নির্মাতা: TM Sohan**

GitHub: https://github.com/tmsohan
