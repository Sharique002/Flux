declare const process: { exit: (code?: number) => void };
import { streamController, telemetryStore, analyticsStore, eventBus } from './index';

async function runVerification() {
  console.log('==================================================');
  console.log('🚀 Starting FEAS Phase 1 Verification...');
  console.log('==================================================');

  let batchProcessedCount = 0;
  
  // Subscribe to batch processed event
  eventBus.subscribe('BATCH_PROCESSED', (count) => {
    batchProcessedCount++;
    console.log(`[Event] BATCH_PROCESSED triggered (count: ${count})`);
  });

  // 1. Initial State Check
  console.log('\n--- 1. Checking Initial States ---');
  console.log('Connection Status:', telemetryStore.getState().connectionStatus);
  console.log('Paused:', streamController.isPaused());
  console.log('Running:', streamController.isRunning());
  console.log('Rows in Store:', telemetryStore.getRowsArray().length);
  
  if (telemetryStore.getState().connectionStatus !== 'disconnected') {
    throw new Error('Initial connection status must be disconnected');
  }

  // 2. Start Stream
  console.log('\n--- 2. Starting Stream ---');
  streamController.start();
  console.log('Connection Status:', telemetryStore.getState().connectionStatus);
  console.log('Running:', streamController.isRunning());

  if (telemetryStore.getState().connectionStatus !== 'connected') {
    throw new Error('Connection status must be connected after start');
  }

  // Wait 1000ms for batches to arrive (approx 5 batches)
  console.log('Waiting 1000ms for data streaming...');
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // 3. Verify Ingested Data and Analytics
  console.log('\n--- 3. Verifying Ingestion ---');
  const rows = telemetryStore.getRowsArray();
  const stats = telemetryStore.getState().statistics;
  const analytics = analyticsStore.getState();

  console.log('Rows Ingested:', rows.length);
  console.log('Batches Processed:', stats.batchesProcessed);
  console.log('Avg Batch Size:', stats.avgBatchSize);
  console.log('EPS (Events Per Second):', stats.eventsPerSecond);
  console.log('Total Revenue Aggregated:', analytics.totalRevenue);
  console.log('Status Counts:', JSON.stringify(analytics.statusCounts));
  console.log('Department Counts:', JSON.stringify(analytics.departmentCounts));
  console.log('Country Counts:', JSON.stringify(analytics.countryCounts));

  if (rows.length === 0) {
    throw new Error('Telemetry rows were not ingested');
  }
  if (analytics.totalRevenue <= 0 && rows.some(r => r.revenue > 0)) {
    throw new Error('Analytics did not aggregate revenue');
  }

  // Verify UID and reference-stable rows caching
  const row1 = rows[0];
  console.log('Sample Row internal_uid format:', row1.internal_uid);
  console.log('Sample Row country:', row1.country);
  console.log('Sample Row department:', row1.department);
  if (!row1.internal_uid || typeof row1.internal_uid !== 'string') {
    throw new Error('Invalid row internal_uid');
  }

  // 4. Test Pause Behavior
  console.log('\n--- 4. Pausing Stream & Checking Buffer ---');
  streamController.pause();
  console.log('Paused state in store:', telemetryStore.getState().isPaused);
  console.log('Stream Controller isPaused:', streamController.isPaused());

  const rowsBeforePause = telemetryStore.getRowsArray().length;
  console.log(`Rows in store at pause point: ${rowsBeforePause}`);

  console.log('Waiting 800ms while paused...');
  await new Promise((resolve) => setTimeout(resolve, 800));

  const rowsAfterWait = telemetryStore.getRowsArray().length;
  const bufferLength = streamController.getPauseBufferLength();
  console.log(`Rows in store after wait: ${rowsAfterWait}`);
  console.log(`Buffered rows in Pause Buffer: ${bufferLength}`);

  if (rowsAfterWait !== rowsBeforePause) {
    throw new Error('TelemetryStore was updated while paused!');
  }
  if (bufferLength === 0) {
    throw new Error('Pause Buffer did not accumulate rows while stream was active and paused!');
  }

  // 5. Test Resume behavior
  console.log('\n--- 5. Resuming Stream ---');
  const preResumeUpdates = batchProcessedCount;
  console.log(`Pre-resume batch updates received: ${preResumeUpdates}`);
  streamController.resume();
  console.log('Paused state in store:', telemetryStore.getState().isPaused);

  // Wait brief moment for processing to catch up
  await new Promise((resolve) => setTimeout(resolve, 100));

  const rowsAfterResume = telemetryStore.getRowsArray().length;
  const postResumeBufferLength = streamController.getPauseBufferLength();
  console.log(`Rows in store after resume: ${rowsAfterResume}`);
  console.log(`Buffered rows in Pause Buffer: ${postResumeBufferLength}`);

  if (postResumeBufferLength !== 0) {
    throw new Error('Pause Buffer was not cleared after resume');
  }
  if (rowsAfterResume <= rowsAfterWait) {
    throw new Error('Store was not updated with buffered rows on resume');
  }

  // 6. Stop Stream
  console.log('\n--- 6. Stopping Stream ---');
  streamController.stop();
  console.log('Connection Status:', telemetryStore.getState().connectionStatus);
  console.log('Running:', streamController.isRunning());

  if (telemetryStore.getState().connectionStatus !== 'disconnected') {
    throw new Error('Connection status must be disconnected after stop');
  }

  console.log('==================================================');
  console.log('✅ FEAS Phase 1 Verification SUCCESSFUL!');
  console.log('==================================================');
  process.exit(0);
}

runVerification().catch((err) => {
  console.error('❌ Verification FAILED:', err);
  process.exit(1);
});
