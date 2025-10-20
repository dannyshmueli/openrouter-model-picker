export interface ModelInfo {
  id: string                    // Model ID (e.g., "openai/gpt-4o")
  name: string                  // Display name
  provider: string              // Provider name
  costTier: 'free' | 'low' | 'medium' | 'high'
  description: string           // Model description
  features?: string[]           // Capability tags
  pricing?: {
    input: number              // Input token price
    output: number             // Output token price
    currency: string           // Currency code
  }
  context?: number             // Context window size
  multimodal?: boolean         // Supports images/files
  reasoning?: boolean          // Supports reasoning/thinking tokens
  streamCancel?: boolean
}

export interface ModelChooserModalProps {
  // Core functionality
  isOpen: boolean
  onClose: () => void
  selectedModel?: string
  onModelChange: (modelId: string) => void
  onModelSelect?: (model: ModelInfo) => void  // Enhanced callback with full model info

  // Data source configuration
  dataSource?: DataSourceConfig // Generic data source configuration
  apiEndpoint?: string         // Legacy: Custom API endpoint (uses default OpenRouter mapping)
  fallbackModels?: ModelInfo[] // Fallback model data

  // Customization
  theme?: 'light' | 'dark' | 'auto' // Theme support with auto detection
  maxHeight?: string           // Custom modal height
  maxWidth?: string            // Custom modal width
  className?: string           // Custom CSS class
  categorizeByType?: boolean   // Show models categorized by free/paid
}

// Generic API model type - represents raw data from any API source
export type ApiModel = Record<string, any>

// Generic API response wrapper
export interface ApiResponse<T = ApiModel> {
  data?: T[]
  models?: T[]
  [key: string]: any
}

// Field mapping configuration for adapting external APIs to ModelInfo
export interface FieldMapping {
  id?: string                    // Path to model ID field (e.g., "id", "model_id")
  name?: string                  // Path to name field
  description?: string           // Path to description field
  contextLength?: string         // Path to context length field
  pricing?: {
    input?: string               // Path to input price field
    output?: string              // Path to output price field
    reasoning?: string           // Path to reasoning price field (optional)
  }
  features?: {
    multimodal?: string | string[] // Path(s) to multimodal indicators
    reasoning?: string | string[]  // Path(s) to reasoning indicators
    modality?: string              // Path to modality field
    inputModalities?: string       // Path to input modalities array
  }
  provider?: string              // Path to provider field
  [key: string]: any            // Allow custom field mappings
}

// Data source configuration
export interface DataSourceConfig {
  type: 'api' | 'static'
  apiEndpoint?: string           // API endpoint URL
  fieldMapping?: FieldMapping    // How to map API fields to ModelInfo
  transformFn?: (data: ApiModel) => Partial<ModelInfo> // Custom transformation function
  responseWrapper?: string       // Path to array in response (e.g., "data", "models")
}

// Legacy types for backward compatibility (OpenRouter-specific)
export interface OpenRouterModel extends ApiModel {
  id: string
  name: string
  description: string
  pricing: {
    prompt: string
    completion: string
    internal_reasoning?: string
  }
  context_length: number
  architecture: {
    modality?: string
    tokenizer: string
    instruct_type?: string
    input_modalities?: string[]
    output_modalities?: string[]
  }
  top_provider: {
    max_completion_tokens?: number
    is_moderated: boolean
  }
  per_request_limits?: {
    prompt_tokens?: string
    completion_tokens?: string
  }
}

export interface OpenRouterResponse extends ApiResponse<OpenRouterModel> {
  data: OpenRouterModel[]
}

export interface FilterState {
  searchTerm: string
  selectedProviders: string[]
  selectedCostTiers: string[]
  showMultimodal: boolean
  hideExperimental: boolean
  showReasoning: boolean
  showStreamCancel: boolean
}

export interface SortConfig {
  key: keyof ModelInfo | null
  direction: 'asc' | 'desc'
} 