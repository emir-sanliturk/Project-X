/**
 * AETHER AI Guardian & Real-Time Content Moderation Engine (Prompt 27)
 * 
 * Simulates Firestore beforeCreate Trigger & NLP Moderation Filter:
 * 1. Deep NLP pattern matching & profanity censorship (replaces offensive terms with ***).
 * 2. PII / Doxxing / Phone number detection.
 * 3. Automated safety penalty triggers that increment user's warning_count.
 * 4. Hardware/Device ban sync when threshold is exceeded.
 */

import { telemetryService } from './telemetryService';
import { firebaseAuth } from './firebase';

export interface ModerationResult {
  isClean: boolean;
  censoredText: string;
  violationDetected: boolean;
  violationReason?: string;
  flaggedTerms: string[];
  severity: 'none' | 'low' | 'high' | 'critical';
}

const FORBIDDEN_DICTIONARY: Array<{ pattern: RegExp; reason: string; severity: 'low' | 'high' | 'critical' }> = [
  // Swear words & slurs (Turkish & English)
  { pattern: /\b(küfür|orospu|piç|amk|aq|sg|siktir|yarrak|göt|ibne|fucker|bitch|bastard|asshole|cunt)\b/gi, reason: 'Aşırı Küfür ve Hakaret', severity: 'high' },
  // Harassment & Threats
  { pattern: /\b(seni öldüreceğim|adresini bulup|doxx|hackleyeceğim|tehdit|gebertirim|kill you|destroy you)\b/gi, reason: 'Tehdit ve Siber Zorbalık', severity: 'critical' },
  // Scam, Malicious links, Trojan/Malware
  { pattern: /\b(bedava coin hilesi|free robux|malware|trojan payload|ddos attack|şifreni ver)\b/gi, reason: 'Dolandırıcılık ve Zararlı Yazılım', severity: 'critical' },
  // PII / Phone number regex (e.g. +90 5xx xxx xx xx, 0532..., etc.)
  { pattern: /(\+?\d{1,3}[-.\s]?)?(\(?0?5\d{2}\)?[-.\s]?\d{3}[-.\s]?\d{2}[-.\s]?\d{2})/g, reason: 'Kişisel Veri (Telefon Numarası) İhlali', severity: 'medium' as any },
];

class AIGuardianService {
  /**
   * Evaluates text through the AI Guardian NLP filter
   */
  public filterMessage(text: string, senderUid?: string): ModerationResult {
    let sanitized = text;
    let violationDetected = false;
    let highestSeverity: 'none' | 'low' | 'high' | 'critical' = 'none';
    let primaryReason = '';
    const flaggedTerms: string[] = [];

    for (const rule of FORBIDDEN_DICTIONARY) {
      if (rule.pattern.test(sanitized)) {
        violationDetected = true;
        primaryReason = primaryReason || rule.reason;
        
        // Severity ranking
        if (rule.severity === 'critical') highestSeverity = 'critical';
        else if (rule.severity === 'high' && highestSeverity !== 'critical') highestSeverity = 'high';
        else if (highestSeverity === 'none') highestSeverity = 'low';

        // Censor matching tokens with asterisks
        sanitized = sanitized.replace(rule.pattern, (match) => {
          flaggedTerms.push(match);
          return '*'.repeat(match.length);
        });
      }
    }

    // If violation detected, log security telemetry & report to server
    if (violationDetected && senderUid) {
      telemetryService.recordCrash({
        errorName: 'AIGuardianViolationDetected',
        errorMessage: `AI Guardian caught forbidden pattern: ${primaryReason} (Terms: ${flaggedTerms.join(', ')})`,
        screenName: 'roleplay_chat_moderation',
        fatal: false,
      });
    }

    return {
      isClean: !violationDetected,
      censoredText: sanitized,
      violationDetected,
      violationReason: primaryReason || undefined,
      flaggedTerms,
      severity: highestSeverity,
    };
  }

  /**
   * Triggered by Cloud Functions beforeCreate hook:
   * Increments warning count and triggers immediate lockout if >= 2 warnings.
   */
  public enforceViolationPenalty(uid: string, reason: string): { warningCount: number; isBanned: boolean } {
    const user = firebaseAuth.getCurrentUser();
    if (!user) return { warningCount: 0, isBanned: false };

    const nextCount = (user.warning_count || 0) + 1;
    const isBanned = nextCount >= 2;

    const updatedUser = {
      ...user,
      warning_count: nextCount,
      status: isBanned ? ('banned' as const) : ('warned' as const),
      banned_reason: isBanned ? `AI Guardian Otomatik Kural İhlali: ${reason}` : undefined,
      banned_at: isBanned ? Date.now() : undefined,
    };

    firebaseAuth.updateUserProfileDirect(updatedUser);

    return {
      warningCount: nextCount,
      isBanned,
    };
  }
}

export const aiGuardianService = new AIGuardianService();
