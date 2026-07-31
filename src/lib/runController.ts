export class RunController {
  private activeRunId = 0;
  private running = false;

  begin(): number | null {
    if (this.running) return null;
    this.running = true;
    this.activeRunId += 1;
    return this.activeRunId;
  }

  stop(): void {
    this.activeRunId += 1;
    this.running = false;
  }

  isActive(runId: number): boolean {
    return this.running && this.activeRunId === runId;
  }

  finish(runId: number): boolean {
    if (!this.isActive(runId)) return false;
    this.running = false;
    return true;
  }
}
