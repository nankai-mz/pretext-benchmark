# Pretext Performance Benchmark

A visual performance comparison tool for [pretext](https://github.com/chenglou/pretext) - a high-performance text measurement and layout engine.

## 🎯 Purpose

This tool demonstrates the performance advantage of Pretext's pure mathematical approach over traditional DOM-based text measurement. It was created as a contribution to the open-source community.

## ✨ Features

- **Single Test**: Run individual benchmarks with configurable parameters
- **Comparison Mode**: Compare performance across text lengths, types, and container widths
- **Heatmap Visualization**: Multi-dimensional performance matrix
- **Export Reports**: Generate Markdown or JSON reports

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 📊 What It Measures

| Metric | DOM Measurement | Pretext |
|--------|----------------|---------|
| Approach | Creates DOM elements, forces layout | Pure math calculation |
| Speed | Slower (requires rendering) | 10x-1000x faster |
| Use Case | Browser only | Browser, Node.js, Web Worker |

## 🛠 Tech Stack

- **Vite** + **React** + **TypeScript**
- **Tailwind CSS** for styling
- **Chart.js** for visualizations

## 📝 License

MIT

## 🙏 Acknowledgments

- [chenglou/pretext](https://github.com/chenglou/pretext) - The amazing library this tool benchmarks