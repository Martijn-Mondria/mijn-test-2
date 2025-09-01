/**
 * Email validation
 */
export function validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }
  
  /**
   * Password strength validation
   */
  export interface PasswordStrength {
    score: number // 0-4
    feedback: string[]
    isValid: boolean
  }
  
  export function validatePassword(password: string): PasswordStrength {
    const feedback: string[] = []
    let score = 0
  
    if (password.length >= 8) score++
    else feedback.push('At least 8 characters required')
  
    if (/[A-Z]/.test(password)) score++
    else feedback.push('Include at least one uppercase letter')
  
    if (/[a-z]/.test(password)) score++
    else feedback.push('Include at least one lowercase letter')
  
    if (/[0-9]/.test(password)) score++
    else feedback.push('Include at least one number')
  
    if (/[^A-Za-z0-9]/.test(password)) score++
    else feedback.push('Consider adding special characters for extra security')
  
    return {
      score,
      feedback,
      isValid: score >= 3 && password.length >= 8
    }
  }
  
  /**
   * Username validation
   */
  export function validateUsername(username: string): {
    isValid: boolean
    error?: string
  } {
    if (username.length < 3) {
      return { isValid: false, error: 'Username must be at least 3 characters' }
    }
    
    if (username.length > 20) {
      return { isValid: false, error: 'Username must be less than 20 characters' }
    }
    
    if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
      return { 
        isValid: false, 
        error: 'Username can only contain letters, numbers, underscores and hyphens' 
      }
    }
    
    return { isValid: true }
  }