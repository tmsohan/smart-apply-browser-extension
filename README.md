###Smart Apply – Job Autofill

One profile. Multiple applications.

Smart Apply is a browser extension that helps you fill job application forms. You save your details once, check the matches, and fill the form with one click.

Works with Google Chrome, Microsoft Edge and Brave.

###Table of contents

Why Smart Apply, Features, How it works, Installation, How to use, Saved fields, Project structure, For developers, Privacy and security, Troubleshooting, Limitations, Roadmap, Contributing, License.

#Why Smart Apply?

Job applicants in Bangladesh often type the same information again and again: names in English and Bangla, addresses, exam results, photo and signature. Smart Apply saves this once and reuses it. It is also useful for people who fill forms for several applicants.

###Features
Save separate profiles for different applicants
Personal details in English and Bangla
Present and permanent address
SSC, HSC, Graduation and Masters records
Photo resized to 300×300 and signature to 300×80 (JPG)
Review every match before filling
Data encrypted and stored only on your computer
How it works
You create a profile and type your details.
You open a job application form.
Smart Apply reads the field names and headings on the page.
It shows what it plans to fill.
You untick anything wrong and click Fill ticked fields.
You check the form and submit it yourself.
Installation
On this GitHub page, click Code, then Download ZIP.
Unzip the downloaded file. Keep the folder in a safe place.
###Open your browser's extension page:
Browser	Address
Chrome	chrome://extensions
Edge	edge://extensions
Brave	brave://extensions
Turn on Developer mode.
Click Load unpacked.
Select the folder that contains manifest.json.
Click the puzzle icon in the toolbar and pin Smart Apply.
How to use
First time
Click the Smart Apply icon.
Type a master password of at least 8 characters.
Click Unlock or create.
Open each section and enter your details.
Open Photo and signature and choose your images.

Remember your password. It cannot be recovered.

###Filling a form
Open the application page.
Click the Smart Apply icon and enter your password.
Choose the applicant profile.
Click Scan this page.
Check the list, then click Fill ticked fields.
Scan and fill once more if new fields appear.
On the next page (photo and signature), scan and fill again.
Managing profiles
New adds a profile.
Delete removes the selected profile (click twice).
Copy present address to permanent copies the address.
Erase all data removes everything (click twice).
Try it safely

 'test-form.html' is a practice form.

###Open the extension's Details page and turn on Allow access to file URLs.
Open 'test-form.html' in the browser.
Fill it using fake details.
Updating
Replace the old files in the same folder with the new ones.
Click the reload icon on the extension page.
Refresh the application page.
Saved fields
Section	Fields
Personal	Name, father’s and mother’s name (English and Bangla), date of birth, gender, nationality, religion, NID, birth registration, passport, marital status, spouse, mobile, email, blood group, quota, departmental status
Address (present and permanent)	Care of, village/road/house, district, upazila/thana, post office, post code
Education (SSC, HSC, Graduation, Masters)	Examination, board/university, roll, registration, result, subject/group, passing year, course duration
Images	Photo (300×300, up to 100 KB), signature (300×80, up to 60 KB)
Project structure
File	Purpose
manifest.json	Extension name, version and permissions
popup.html	Layout of the popup window
popup.js	Profiles, encryption, image resizing and buttons
content.js	Finds form fields, matches and fills them
test-form.html	Practice form for testing
For developers

Smart Apply uses plain HTML, CSS and JavaScript (Manifest V3). There is no build step.

bash
git clone https://github.com/USERNAME/smart-apply-browser-extension.git
cd smart-apply-browser-extension

Load the folder with Load unpacked. After editing a file, click the reload icon on the extension page.

Permissions used
Permission	Reason
storage	Keep your encrypted profiles
activeTab	Access the current tab only when you use the extension
scripting	Read and fill the form on that tab
Privacy and security
Profiles are encrypted with AES-GCM.
Nothing is sent to any server by the extension.
Closing the popup locks it.
It does not submit forms, solve CAPTCHA or handle OTP.
Removing the extension deletes its saved data.
Never upload real personal documents or data to GitHub.
Troubleshooting
Problem	Solution
“This page cannot be scanned”	Browser pages and some protected pages do not allow extensions. For local files, turn on Allow access to file URLs.
“No matching fields”	Check that your profile has data. The website may use unusual field names.
A dropdown is not filled	Type the value exactly as it appears in the dropdown.
Upazila or new boxes stay empty	Scan and fill a second time.
Photo is rejected by the website	Use a recent colour photo with your face in the centre.
Changes do not appear	Reload the extension, then refresh the page.
Forgot password	It cannot be recovered. Remove the extension, install it again and re-enter your data.
Limitations

This is an early version.

Some websites may have fields it cannot match.
Dropdown values must be spelled as the website spells them.
Job experience, other documents, history and backup are not included.
Forms inside frames are not supported.
Roadmap
Backup: import and export profiles
Application history
Multiple extra education records
Bangla interface
Site-specific support for more job portals
Automated tests
Contributing
Fork this repository.
Create a branch for your change.
Test with fake data only.
Open a pull request and describe what you changed.

To report a problem, open an issue with the field name and website. Remove all personal information from screenshots.

License

MIT License. See LICENSE.

