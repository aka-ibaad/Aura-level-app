import { Injectable, Logger } from '@nestjs/common';
import { MissionGenerationStrategy, GeneratedMission } from './mission-generation.strategy';
import { FitnessGoal } from '@prisma/client';

/**
 * Stub for future OpenAI-powered mission generation.
 * When OpenAI integration is ready, inject OpenAI client here,
 * build a prompt from user context, and parse the structured response.
 *
 * Swap in via MissionModule by changing:
 *   { provide: MissionGenerationStrategy, useClass: FutureOpenAIMissionGenerator }
 */
@Injectable()
export class FutureOpenAIMissionGenerator extends MissionGenerationStrategy {
  private readonly logger = new Logger(FutureOpenAIMissionGenerator.name);

  async generateDailyMissions(
    userId: string,
    level: number,
    fitnessGoal?: FitnessGoal,
    currentStreak?: number,
  ): Promise<GeneratedMission[]> {
    this.logger.warn(
      `FutureOpenAIMissionGenerator is a stub. OpenAI integration not yet configured.`,
    );

    // TODO: Replace with real OpenAI call:
    // const prompt = this.buildPrompt(userId, level, fitnessGoal, currentStreak);
    // const response = await this.openai.chat.completions.create({ ... });
    // return this.parseResponse(response);

    return [];
  }

  // private buildPrompt(...): string { ... }
  // private parseResponse(response: any): GeneratedMission[] { ... }
}
