// Realtime connection manager with exponential backoff
export type ConnectionStatus = 'connected' | 'connecting' | 'disconnected' | 'error';

export class RealtimeManager {
  private retries = 0;
  private maxRetries = 10;
  private baseDelay = 1000;

  getDelay() {
    const delay = Math.min(this.baseDelay * Math.pow(2, this.retries), 30000);
    return delay + Math.random() * 500; // jitter
  }

  async reconnect(connectFn: () => Promise<void>) {
    while (this.retries < this.maxRetries) {
      try {
        await connectFn();
        this.retries = 0;
        return;
      } catch {
        this.retries++;
        await new Promise(r => setTimeout(r, this.getDelay()));
      }
    }
    throw new Error('Max reconnection attempts reached');
  }
}
