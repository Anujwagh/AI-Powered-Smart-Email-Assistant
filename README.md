# AI-Powered Smart Email Assistant

An AI-powered email assistant that generates context-aware email replies using Google Gemini AI. Built with Spring Boot 3 and a Chrome extension, the application integrates directly with Gmail to simplify email drafting and improve productivity.

## Features

- AI-generated email replies based on the original email content.
- Customizable response tones, such as professional, casual, and friendly.
- Gmail integration through a Chrome extension.
- RESTful backend powered by Spring Boot 3.
- Simple and user-friendly interface.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Java | Backend development |
| Spring Boot 3 | REST API development |
| Google Gemini API | AI-powered reply generation |
| HTML and JavaScript | Chrome extension interface and functionality |
| Chrome Extension | Gmail integration |

## Architecture

```mermaid
flowchart LR
    A[Gmail] <--> B[Chrome Extension]
    B <-->|REST API| C[Spring Boot Backend]
    C <-->|Request and response| D[Google Gemini API]
```

## How It Works

1. Open an email in Gmail and start composing a reply.
2. Use the AI reply feature provided by the Chrome extension.
3. The extension sends the email content and selected tone to the Spring Boot backend.
4. The backend builds a prompt and requests a response from the Gemini API.
5. The generated reply is returned to the extension and inserted into the Gmail compose window for review.

## Getting Started

### Prerequisites

- Java 17 or later
- Maven (or the Maven Wrapper included in the project)
- Google Chrome
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)
- Git (optional)

### 1. Get the source code

Clone your GitHub repository or download the project source code. Open the Spring Boot backend folder in your IDE or terminal.

### 2. Configure the Gemini API

Configure the Gemini API key and model endpoint using the property names defined in your backend's `application.properties` or `application.yml` file.

For example, if your application uses the `gemini.api.key` property, you can configure it as follows:

```properties
gemini.api.key=${GEMINI_API_KEY}
```

Set the environment variable before starting the backend.

**Windows PowerShell:**

```powershell
$env:GEMINI_API_KEY="your-api-key"
```

**Linux/macOS:**

```bash
export GEMINI_API_KEY="your-api-key"
```

Never commit your API key to GitHub or expose it in Chrome extension source code.

### 3. Run the Spring Boot backend

```bash
mvn spring-boot:run
```

If the Maven Wrapper is available, you can also run `./mvnw spring-boot:run` on Linux/macOS or `./mvnw.cmd spring-boot:run` in Windows PowerShell.

The expected local backend address is `http://localhost:8080` unless you configured a different port.

### 4. Install the Chrome extension

1. Open Google Chrome and navigate to `chrome://extensions/`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select the extension folder containing `manifest.json`.
5. Open or refresh Gmail and test the AI reply feature.

## REST API

### Generate an email reply

**Endpoint:** `POST /api/email/generate`

**Content-Type:** `application/json`

Example request:

```json
{
  "emailContent": "Hi, are you available for a meeting tomorrow?",
  "tone": "professional"
}
```

Example generated response (illustrative):

```text
Hello,

Thank you for reaching out. I would be happy to attend a meeting tomorrow.
Please let me know your preferred time.

Best regards
```

The exact response format depends on the backend implementation. AI-generated responses may vary.

## Troubleshooting

- Ensure the Spring Boot backend is running before using the extension.
- Verify the Gemini API key, configured model endpoint, and API quota.
- Check the extension's backend URL, host permissions, and backend CORS configuration if requests fail.
- Reload the extension and refresh Gmail after making changes to extension code.
- Inspect browser developer tools and backend logs to diagnose errors.

## Privacy and Security

Email content submitted for reply generation is sent to the backend and Google Gemini API. Avoid submitting confidential or sensitive information without appropriate authorization. Review generated replies before sending them. Keep API credentials on the server side.

## Future Enhancements

- Support for additional response tones and languages.
- Email summarization and grammar improvement.
- Reply length customization.
- Support for additional email platforms.

## Author

Developed as a software engineering project demonstrating Java backend development, REST APIs, generative AI integration, and Chrome extension development.
