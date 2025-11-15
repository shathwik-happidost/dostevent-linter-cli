# DostEvent Schema Linter

A lightweight, production-ready TypeScript CLI tool for validating **DostEvent JSON** files using **Zod**.

![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![License](https://img.shields.io/badge/license-MIT-yellow)

---

## 🚀 Overview

This tool validates DostEvent JSON files to ensure they follow the official schema used across the Dost ecosystem. It provides fast validation, clean CLI output, and actionable error messages—perfect for development and CI pipelines.

---

## ✨ Features

* 🚦 **Zod-powered validation**
* 📁 **Single file & batch validation**
* 🎨 **Clean, colored CLI output**
* 📝 **Clear error messages**
* 🔧 **Verbose mode for debugging**
* ⚙️ **CI-friendly exit codes**

---

## 🧪 Usage

### Validate one file

```bash
node dist/cli/index.js validate <file>
```

Example:

```bash
node dist/cli/index.js validate samples/valid/sample-1.json
```

### Batch validate

```bash
node dist/cli/index.js batch "samples/**/*.json"
```

### Verbose mode

```bash
node dist/cli/index.js validate <file> -v
```

### Help

```bash
node dist/cli/index.js --help
```

---

## 📂 Project Structure

```
dostevent-linter/
├── dist/                  # Compiled JS
├── src/                   # TypeScript source
│   ├── cli/               # CLI entry
│   ├── config/            # Exit codes & constants
│   ├── core/              # Schemas + validators
│   └── utils/             # Logging + formatting
├── samples/               # Valid + invalid examples
└── README.md
```

---

## 📖 DostEvent Schema (Summary)

### **Required Fields**

| Field                     | Type            |
| ------------------------- | --------------- |
| version                   | string (semver) |
| timestamp                 | ISO 8601 string |
| eventId                   | UUID v4         |
| sessionId                 | string          |
| sourceEntityId            | rDNS string     |
| isAiGenerated             | boolean         |
| sourceEntityEndPoint      | URL             |
| destinationEntityEndPoint | URL             |
| apiKeyId                  | string          |
| message                   | object          |
| payload                   | object          |

### **Optional Fields**

* eventType
* eventPriority
* eventHint
* location
* address

---

## 🚦 Exit Codes

| Code | Meaning           |
| ---- | ----------------- |
| `0`  | All valid         |
| `1`  | Validation errors |
| `2`  | File not found    |
| `3`  | Invalid JSON      |
| `99` | Unexpected error  |

---

## 🧑‍💻 Development

```bash
npm run build
npm run lint
npm run type-check
```

To modify the schema:

* Edit: `src/core/schemas/dostEventSchema.ts`
* Build again: `npm run build`

---

## 👥 Author

**Shathwik** – Software Engineer Intern
Built for the **Dost ecosystem**