# AI Model Picker

A flexible, configurable React component for browsing and selecting AI models from any data source. Built with TypeScript, fully accessible, and easily customizable.

[![npm version](https://badge.fury.io/js/ai-model-picker.svg)](https://badge.fury.io/js/ai-model-picker)

## 🎯 Overview

This library provides a generic model selection interface that can work with any AI model API or static data source. Through a configurable field mapping system, you can adapt it to your specific API structure.

**Perfect for:**
- AI playgrounds and developer tools
- Multi-model AI applications
- Cost optimization dashboards
- Educational tools
- Model comparison interfaces

## ✨ Features

- 🔌 **Configurable Data Sources**: Use any API or static data with custom field mappings
- 🔍 **Smart Filtering**: Real-time search across names, providers, descriptions, and features
- 🧠 **Advanced Detection**: Built-in support for reasoning models, multimodal capabilities, and more
- 💰 **Cost Awareness**: Color-coded pricing tiers and detailed cost breakdowns
- 📊 **Rich Metadata**: Context windows, capabilities, and performance information
- ♿ **Fully Accessible**: Keyboard navigation, screen reader support, ARIA compliance
- 📱 **Responsive Design**: Optimized for all screen sizes
- 🎨 **Customizable**: Light/dark themes, custom sizing, CSS classes
- 🔒 **Type Safe**: Full TypeScript support with comprehensive type definitions

## 🚀 Installation

```bash
npm install ai-model-picker
# or
yarn add ai-model-picker
# or
pnpm add ai-model-picker
```

## 📦 Quick Start

### Using with OpenRouter (Default)

The component works out-of-the-box with OpenRouter's API:

```tsx
import React, { useState } from 'react'
import { ModelChooserModal } from 'ai-model-picker'
import 'ai-model-picker/styles'

function App() {
  const [selectedModel, setSelectedModel] = useState('openai/gpt-4o-mini')
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <button onClick={() => setIsModalOpen(true)}>
        Choose Model: {selectedModel}
      </button>

      <ModelChooserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedModel={selectedModel}
        onModelChange={setSelectedModel}
      />
    </>
  )
}
```

### Using with Custom API

Configure the component to work with any API structure:

```tsx
import { ModelChooserModal, DataSourceConfig } from 'ai-model-picker'

const customDataSource: DataSourceConfig = {
  type: 'api',
  apiEndpoint: 'https://your-api.com/models',
  responseWrapper: 'models', // Path to array in response
  transformFn: (apiModel) => ({
    id: apiModel.model_id,
    name: apiModel.display_name,
    provider: apiModel.provider,
    description: apiModel.description,
    costTier: calculateCostTier(apiModel.price),
    pricing: {
      input: apiModel.price.input,
      output: apiModel.price.output,
      currency: 'USD'
    },
    context: apiModel.max_tokens,
    multimodal: apiModel.supports_vision,
    reasoning: apiModel.supports_reasoning
  })
}

function App() {
  return (
    <ModelChooserModal
      isOpen={isOpen}
      onClose={onClose}
      selectedModel={selectedModel}
      onModelChange={setSelectedModel}
      dataSource={customDataSource}
    />
  )
}
```

### Using with Static Data

You can also provide a static list of models:

```tsx
import { ModelInfo } from 'ai-model-picker'

const staticModels: ModelInfo[] = [
  {
    id: 'gpt-4',
    name: 'GPT-4',
    provider: 'OpenAI',
    costTier: 'high',
    description: 'Most capable GPT-4 model',
    pricing: { input: 0.03, output: 0.06, currency: 'USD' },
    context: 8192,
    multimodal: false,
    reasoning: false
  },
  // ... more models
]

<ModelChooserModal
  isOpen={isOpen}
  onClose={onClose}
  selectedModel={selectedModel}
  onModelChange={setSelectedModel}
  fallbackModels={staticModels}
/>
```

## 🔧 Configuration

### Props

#### Core Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `isOpen` | `boolean` | ✅ | Controls modal visibility |
| `onClose` | `() => void` | ✅ | Called when modal is closed |
| `selectedModel` | `string` | ❌ | Currently selected model ID |
| `onModelChange` | `(modelId: string) => void` | ✅ | Called when a model is selected |
| `onModelSelect` | `(model: ModelInfo) => void` | ❌ | Called with full model info on selection |

#### Data Source Props

| Prop | Type | Description |
|------|------|-------------|
| `dataSource` | `DataSourceConfig` | Complete data source configuration (see below) |
| `apiEndpoint` | `string` | Simple API endpoint (uses OpenRouter defaults) |
| `fallbackModels` | `ModelInfo[]` | Static fallback models |

#### Customization Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `theme` | `'light' \| 'dark' \| 'auto'` | `'light'` | Color theme |
| `maxHeight` | `string` | `'80vh'` | Maximum modal height |
| `maxWidth` | `string` | - | Maximum modal width |
| `className` | `string` | - | Additional CSS class |
| `categorizeByType` | `boolean` | `false` | Group models by free/paid |

### DataSourceConfig

```typescript
interface DataSourceConfig {
  type: 'api' | 'static'
  apiEndpoint?: string
  responseWrapper?: string  // Path to models array (e.g., "data", "models")
  transformFn?: (apiModel: any) => Partial<ModelInfo>
  fieldMapping?: FieldMapping
}
```

### FieldMapping

For fine-grained control without writing a full transform function:

```typescript
interface FieldMapping {
  id?: string                    // Path to model ID
  name?: string                  // Path to name
  description?: string           // Path to description
  contextLength?: string         // Path to context length
  pricing?: {
    input?: string               // Path to input price
    output?: string              // Path to output price
    reasoning?: string           // Path to reasoning price
  }
  features?: {
    multimodal?: string | string[]
    reasoning?: string | string[]
    modality?: string
    inputModalities?: string
  }
  provider?: string              // Path to provider
}
```

## 🎨 Styling

### Using Default Styles

```tsx
import 'ai-model-picker/styles'
```

### Custom CSS Variables

Override the default theme with CSS variables:

```css
.model-picker-modal {
  --mp-primary-color: #3b82f6;
  --mp-primary-hover: #2563eb;
  --mp-background: #ffffff;
  --mp-text: #111827;
  --mp-text-secondary: #6b7280;
  --mp-border: #e5e7eb;
  --mp-shadow: rgba(0, 0, 0, 0.1);
}

.model-picker-modal.dark {
  --mp-primary-color: #60a5fa;
  --mp-background: #1f2937;
  --mp-text: #f9fafb;
  --mp-text-secondary: #d1d5db;
  --mp-border: #374151;
}
```

## 📖 TypeScript Support

The library is written in TypeScript and exports all necessary types:

```tsx
import type {
  ModelInfo,
  ModelChooserModalProps,
  DataSourceConfig,
  FieldMapping,
  ApiModel,
  ApiResponse,
  FilterState,
  SortConfig
} from 'ai-model-picker'
```

## 🔌 Advanced Examples

### Creating an OpenRouter Helper

```tsx
import { createOpenRouterConfig } from 'ai-model-picker'

const openRouterConfig = createOpenRouterConfig(
  'https://openrouter.ai/api/v1/models'
)

<ModelChooserModal
  isOpen={isOpen}
  onClose={onClose}
  selectedModel={selectedModel}
  onModelChange={setSelectedModel}
  dataSource={openRouterConfig}
/>
```

### Using with Anthropic's API

```tsx
const anthropicConfig: DataSourceConfig = {
  type: 'api',
  apiEndpoint: 'https://api.anthropic.com/v1/models',
  responseWrapper: 'data',
  transformFn: (model) => ({
    id: model.id,
    name: model.display_name,
    provider: 'Anthropic',
    costTier: model.id.includes('opus') ? 'high' : 'medium',
    description: model.description,
    pricing: {
      input: model.pricing.input / 1000000,
      output: model.pricing.output / 1000000,
      currency: 'USD'
    },
    context: model.context_window,
    multimodal: model.vision_enabled
  })
}
```

### Handling Different Response Formats

```tsx
// API returns: { success: true, models: [...] }
const customConfig: DataSourceConfig = {
  type: 'api',
  apiEndpoint: 'https://api.example.com/v1/models',
  responseWrapper: 'models',
  transformFn: (model) => ({
    id: model.uuid,
    name: model.title,
    provider: model.organization,
    costTier: model.tier as 'free' | 'low' | 'medium' | 'high',
    description: model.info,
    pricing: {
      input: parseFloat(model.cost.in),
      output: parseFloat(model.cost.out),
      currency: 'USD'
    },
    context: parseInt(model.max_context),
    multimodal: model.features.includes('vision'),
    reasoning: model.features.includes('reasoning')
  })
}
```

## 🧪 Development

```bash
# Install dependencies
npm install

# Start development server with demo
npm run dev

# Build library
npm run build

# Type check
npm run type-check

# Lint
npm run lint
```

## 📝 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 💡 Credits

Originally built as [openrouter-model-picker](https://github.com/dannyshmueli/openrouter-model-picker) - a specialized component for OpenRouter. Generalized to support any AI model API.

---

**Note**: This library is framework-agnostic in design but currently provides React bindings. Support for other frameworks may be added in future versions.
