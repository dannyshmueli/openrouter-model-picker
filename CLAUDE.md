# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a generic React component library that provides a configurable model selection UI for AI models. It can fetch data from any API or use static data sources, with a flexible field mapping system to adapt to different data structures. While it works out-of-the-box with OpenRouter, it's designed to be API-agnostic.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (runs demo app)
npm run dev

# Build the library
npm run build

# Create package for testing
npm pack

# Type checking
npm run type-check

# Linting
npm run lint

# Preview built library
npm run preview
```

## Architecture

The library exports a main component `ModelChooserModal` with supporting hooks, utilities, and configuration types:

### Core Components
- **src/components/ModelChooserModal.tsx**: Main modal component that orchestrates the UI
- **src/components/FilterBar.tsx**: Search and filter controls
- **src/components/ModelTable.tsx**: Sortable table displaying models
- **src/components/LoadingState.tsx**: Loading, error, and empty state components

### Data Layer
- **src/utils/apiClient.ts**: Generic API client supporting configurable data sources
- **src/hooks/useModelData.ts**: Hook for fetching and managing model data
- **src/hooks/useFiltering.ts**: Hook for search and filter logic

### Type System
- **src/types/index.ts**: TypeScript interfaces including:
  - `ModelInfo`: Internal model representation
  - `DataSourceConfig`: Configuration for data sources
  - `FieldMapping`: Field mapping configuration
  - `ApiModel` / `ApiResponse`: Generic API types
  - Legacy `OpenRouterModel` / `OpenRouterResponse` for backward compatibility

### Utilities
- **src/utils/formatters.ts**: Utility functions for formatting prices, context lengths, etc.

The demo app (src/DemoApp.tsx) showcases library usage with OpenRouter and is served by `npm run dev`.

## Key Technical Details

1. **Generic Data Sources**: The component supports:
   - Any REST API via configurable endpoints and field mappings
   - Static data via the `fallbackModels` prop
   - Custom transformation functions via `transformFn`
   - Built-in OpenRouter support via `createOpenRouterConfig()`

2. **Field Mapping System**: Users can map their API's field structure to the internal `ModelInfo` type using either:
   - `fieldMapping`: Declarative field path configuration
   - `transformFn`: Custom transformation function

3. **Default Behavior**: Without configuration, the component uses OpenRouter's API structure as the default, maintaining backward compatibility.

4. **State Management**: Uses React hooks for local state. No external state management library.

5. **Styling**: CSS modules with the main modal styles in `src/styles/modal.css`. Uses CSS custom properties (`--mp-*` prefix) for theming. The component is customizable via className props and CSS variable overrides.

6. **Build Output**: Vite builds to both ES modules and CommonJS formats. TypeScript declarations are generated separately. Library name in UMD builds: `AIModelPicker`.

7. **No Test Infrastructure**: Currently no unit tests. Consider using Vitest for future testing needs as it integrates well with Vite.

8. **Cross-platform Build**: Uses a Node.js script (scripts/copy-styles.js) for file operations to ensure Windows compatibility.

## Common Tasks

### Adding Support for a New API Provider
1. Create a new configuration helper in `src/utils/apiClient.ts` (similar to `createOpenRouterConfig`)
2. Define the field mapping or transform function for the provider's API structure
3. Document the configuration in README.md
4. Optionally add a demo example in DemoApp.tsx

### Modifying the Core Data Model
1. Update `ModelInfo` interface in `src/types/index.ts`
2. Update transformation logic in `src/utils/apiClient.ts`
3. Update any affected components (ModelTable, FilterBar, etc.)
4. Update TypeScript exports in `src/index.ts`
5. Test with demo app (`npm run dev`)

### Adding New Filter Capabilities
1. Update `FilterState` in `src/types/index.ts`
2. Add filter logic in `src/hooks/useFiltering.ts`
3. Add UI controls in `src/components/FilterBar.tsx`
4. Update documentation in README.md

### Updating Styles
- Modal styles are in `src/styles/modal.css`
- Component-specific styles use CSS-in-JS via style props
- CSS custom properties use `--mp-` prefix (model-picker)
- Maintain accessibility (focus states, ARIA attributes)
- Support both light and dark themes

### Working with OpenRouter-Specific Code
The library maintains OpenRouter-specific logic for backward compatibility:
- Default API endpoint and field mappings
- Reasoning model detection patterns
- Stream cancellation provider list
- Deprecated model filtering
- These are used when no custom `dataSource` is provided

## Configuration Examples

### Using Generic API
```typescript
const config: DataSourceConfig = {
  type: 'api',
  apiEndpoint: 'https://api.example.com/models',
  responseWrapper: 'models',
  transformFn: (model) => ({
    id: model.id,
    name: model.name,
    provider: model.org,
    // ... map other fields
  })
}
```

### Using OpenRouter (Default)
```typescript
// Simple: just provide endpoint or use default
<ModelChooserModal apiEndpoint="https://openrouter.ai/api/v1/models" />

// Or use helper
import { createOpenRouterConfig } from 'ai-model-picker'
const config = createOpenRouterConfig()
<ModelChooserModal dataSource={config} />
```

### Using Static Data
```typescript
const models: ModelInfo[] = [/* ... */]
<ModelChooserModal fallbackModels={models} />
```

## Important Notes

- The library is designed to be generic but maintains OpenRouter as the default for backward compatibility
- All OpenRouter-specific code is optional and only used when no custom data source is configured
- The `testModel` function in ApiClient is still OpenRouter-specific and may not work with other APIs
- CSS class names use `.model-picker-modal` prefix (was `.openrouter-modal`)
- CSS custom properties use `--mp-` prefix (was `--or-`)
