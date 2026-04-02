export interface Message {
  id:        string
  role:      'user' | 'assistant'
  content:   string
  timestamp: Date
  streaming?: boolean
}

export interface ChatRequest {
  instruction: string
  input_text?: string
}

export interface QuickPrompt {
  label:       string
  icon:        string
  instruction: string
  input:       string
  category:    'crop' | 'profit' | 'equipment' | 'scheme' | 'pest' | 'calendar' | 'soil' | 'irrigation'
}
