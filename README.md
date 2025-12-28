Floward Automation & Manual Testing Project
1. Project Overview
This repository contains the Quality Control deliverables for the Floward mobile application. It includes:


Manual Task: Comprehensive test cases for the Checkout Module.


Automation Task: A BDD-based framework using Appium and JavaScript to automate Sign Up, Login, and Cart flows.

2. Manual Testing Deliverables
The manual test cases for the Floward Checkout Module follow the required structure: ID, Description, Preconditions, Steps, and Expected Results.

3. Automation Framework
The automation is built with Appium using the Cucumber (BDD) design pattern.

Prerequisites
Node.js: v18.0 or higher.

Appium Server: v2.x.

Android SDK / Xcode: For device emulation.

Appium Inspector: For element identification.

Installation
Clone the repository and install dependencies:

Ensure your Appium server is running:

Running Scenarios Independently
To ensure scenarios run independently without the app staying on the previous screen, the framework uses Before and After hooks to terminate and relaunch the app package (com.floward.customer).

Execution Command
To run all scenarios in sequence but with independent app states:

4. Automated Scenarios 

The framework implements the following flows:


Sign Up with Valid Data: Dynamic registration using Gherkin DataTables.


Login: Authentication using the registered account.


Add Item to Cart: Product selection and cart verification.