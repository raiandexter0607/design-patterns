/*
⚙️ Exercise 2: Logger Factory (Functional)

🎯 Goal:
Create a function `loggerFactory(level)` that returns a logger function.

When the returned logger is called, it should prefix the message with:
- The level (e.g. INFO, WARN, ERROR)
- The current timestamp

📋 Example:
const warn = loggerFactory('warn');
warn('Disk usage high');
// Output example: [WARN - 2025-11-11T16:00:00Z]: Disk usage high

💡 Hints:
- Use closures to capture the `level`.
- Use `new Date().toISOString()` for timestamps.
*/

const loggerFactory = (level) => {
    return (message) => {
        const date = new Date().toISOString()
        const prefix = level.toUpperCase()
        console.log(`[${prefix} - ${date}]: ${message}`)
    }
}

const loggerInfo = loggerFactory('info')
const loggerWarning = loggerFactory('warning')
const loggerError = loggerFactory('error')


loggerInfo('running process...')
loggerWarning('Warning logger...')
loggerError('Error logger...')