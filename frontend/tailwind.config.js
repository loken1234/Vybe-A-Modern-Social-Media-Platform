export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  safelist: [
    {
      pattern: /h-\[.*?\]/,
    },
    {
      pattern: /w-\[.*?\]/,
    },
  ],
}
