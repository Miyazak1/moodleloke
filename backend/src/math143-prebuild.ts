import 'reflect-metadata';
import { Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { PrismaModule } from './prisma/prisma.module';
import { PrismaService } from './prisma/prisma.service';
import { QuestionEnginePluginModule } from './question-engine-plugin/question-engine-plugin.module';
import { VerifiedQuestionSupplyService } from './question-engine-plugin/verified-question-supply.service';
import { AdaptiveQuestionProviderService } from './csca-special-practice/adaptive-question-provider.service';
import { MathInventoryService } from './csca-special-practice/math-inventory.service';

// No web listener, application bootstrap jobs, student accounts or data imports.
@Module({
  imports: [PrismaModule, QuestionEnginePluginModule],
  providers: [AdaptiveQuestionProviderService, MathInventoryService]
})
class PrebuildModule {}

async function main() {
  const expected = process.argv.find(a => a.startsWith('--database='))?.slice('--database='.length);
  const url = new URL(process.env.DATABASE_URL ?? '');
  if (!expected || url.pathname !== '/' + expected || !['postgresql:', 'postgres:'].includes(url.protocol) ||
      process.env.MATH143_PREBUILD_ENABLED !== 'true' || process.env.MATH143_REALTIME_ENABLED === 'true') {
    throw Error('math_prebuild_requires_matching_database_and_explicit_opt_in');
  }
  process.env.MATH143_INVENTORY_ENABLED = 'false';
  const app = await NestFactory.createApplicationContext(PrebuildModule, { logger: ['error', 'warn'], abortOnError: false });
  try {
    const db = app.get(PrismaService);
    const [{name}] = await db.$queryRaw<{name:string}[]>`SELECT current_database() AS name`;
    if (name !== expected) throw Error('math_prebuild_database_mismatch');
    if (!app.get(VerifiedQuestionSupplyService).isEnabled()) throw Error('math_prebuild_engine_not_ready');
    const summary = await app.get(MathInventoryService).runOnce(true);
    if (!summary?.manual) throw Error('math_prebuild_not_started');
    console.log(JSON.stringify(summary));
  } finally {
    await app.close();
  }
}

if (require.main === module) {
  main().catch((err: unknown) => {
    const message = err instanceof Error ? err.message : '';
    console.error(/^math_[a-z_]+$/.test(message) ? message : 'math_prebuild_failed');
    process.exitCode = 1;
  });
}
