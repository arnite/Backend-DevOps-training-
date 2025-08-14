<!--
Scenario:
Your team is releasing version 2.0 of a developer tool called QuickDeploy, which helps developers deploy web apps to the cloud in minutes. You’ve been asked to update the README for the GitHub repository so new users can quickly understand how to install, configure, and use the tool.

Goal:***
Create a well-structured Markdown README that meets the following requirements:

Title & Description

Add a clear project title and a short description about QuickDeploy.

Installation Instructions

Use an ordered list for the installation steps.

Usage Section

Include a code block showing how to run the quickdeploy init command.

Mention the --verbose flag using inline code.

Features

Use an unordered list to show at least 4 features of QuickDeploy.

Make the most important feature bold.

Screenshot

Add an image placeholder for a screenshot of the tool.

Documentation Link

Provide a clickable link to the online documentation.

Contributing

Add a blockquote encouraging contributions.

Release Notes

Create a horizontal line separator.

Add a version 2.0 changelog in a table with columns: Change, Description.

Checklist

Add a task list with at least 3 items for future improvements.
 -->

# QuickDeploy 2.0

## 1. Description

QuickDeploy is an application which helps developers deploy web apps to the cloud in minutes.

## 2. Installation

### 2.1 Prerequisite

1. Latest version of node.js
2. Environmental variables
   ```npm
   NODE_ENV: Poduction
   PORT: 3000
   PASSKEY: 83yhru^#
   ```
3. Starting application: After installation, navigate to your app directory then run this in the terminal `start --verbose`. Then you can now start the deployment process with the following commands below.

- `add your application`
- `commit your application`
- `build your application`
- `deploy -m "first update"`

You can see a preview of how it should look below.
[Preview]()

## 3. Documentation link

You can view the more detailed documentation [here]()

## 4. Contributing

> We heavily support contributing to the project.
>
> Just make sure you follow the rules when doing so.

## 5. Release notes

1. We updated this version to resolve previous version's bug

---

### Changelog table

| Change         | Description                                                            |
| -------------- | ---------------------------------------------------------------------- |
| Load Delay     | Made update to resolve that                                            |
| Building issue | We are happy to inform you we have resolved the issue during deploying |

### Future improvements

- [x] Faster load time
- [x] Build bug resolved.
