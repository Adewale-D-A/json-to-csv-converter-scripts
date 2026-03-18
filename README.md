# JSON TO CSV CONVERTER

This project provides a logic to convert an exisiting JSON array to a CSV file. Written in TypeScript. Ideal for creating an export function.

---

## Prerequisites

The following tools are required to run and maintain this project:

| Package       | Purpose                      |
|---------------|------------------------------|
| TypeScript    | Static typing                |

A working knowledge of these tools is required for collaboration.

---

## Local Development Setup

1. Install dependencies:
```bash
npm install
```
2. Create a runnable build:
```bash
npm run build
```
2. Initiate conversion process:
```bash
npm run start
```

## Folder Structure
```
project-root/
├── src/
│     |── index.ts     # App entry point
│     |── array-to-csv.ts     # Util function that performs the conversion
│     └── format-extractor.ts     # Util function designed to target specific object structure
|
├── my-json-files/
│     └── dataset_001.json   # Test dataset
│
├── package.json
├── package-lock.json
├── type.ts # Predefined sample data type
├── tsconfig.json
└── README.md

Note: If no custom output filename is provided in the prompt, the converted file will be saved as "original-filename-converted.csv" in the project root.
```
