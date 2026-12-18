import { DistilledSpineRecord } from './etl_distill_backbone';

export interface LineageEnvelope {
  readonly schemaVersion: '2.0';
  readonly checksum: string;
  readonly record: DistilledSpineRecord;
}

export function sealSchemaLineage(record: DistilledSpineRecord): LineageEnvelope {
  return {
    schemaVersion: '2.0',
    checksum: `sha256:${record.spineId}`,
    record,
  };
}
