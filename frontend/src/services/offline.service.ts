import { PendingChange, SyncLog } from '../../shared/models/types';

export class OfflineService {
  private static instance: OfflineService;
  private isOnline: boolean = navigator.onLine;
  private pendingChanges: Map<string, PendingChange> = new Map();
  private listeners: ((isOnline: boolean) => void)[] = [];

  private constructor() {
    this.initializeEventListeners();
    this.loadPendingChanges();
  }

  static getInstance(): OfflineService {
    if (!OfflineService.instance) {
      OfflineService.instance = new OfflineService();
    }
    return OfflineService.instance;
  }

  private initializeEventListeners(): void {
    window.addEventListener('online', () => this.handleOnline());
    window.addEventListener('offline', () => this.handleOffline());
  }

  private handleOnline(): void {
    console.log('📡 Application is online');
    this.isOnline = true;
    this.notifyListeners(true);
    this.syncPendingChanges();
  }

  private handleOffline(): void {
    console.log('📴 Application is offline');
    this.isOnline = false;
    this.notifyListeners(false);
  }

  isConnected(): boolean {
    return this.isOnline;
  }

  addListener(callback: (isOnline: boolean) => void): void {
    this.listeners.push(callback);
  }

  removeListener(callback: (isOnline: boolean) => void): void {
    this.listeners = this.listeners.filter(l => l !== callback);
  }

  private notifyListeners(isOnline: boolean): void {
    this.listeners.forEach(callback => callback(isOnline));
  }

  addPendingChange(change: PendingChange): void {
    this.pendingChanges.set(change.id, change);
    this.savePendingChanges();
  }

  getPendingChanges(): PendingChange[] {
    return Array.from(this.pendingChanges.values());
  }

  removePendingChange(changeId: string): void {
    this.pendingChanges.delete(changeId);
    this.savePendingChanges();
  }

  private savePendingChanges(): void {
    try {
      const changesArray = Array.from(this.pendingChanges.values());
      localStorage.setItem('pending_changes', JSON.stringify(changesArray));
    } catch (error) {
      console.error('Failed to save pending changes:', error);
    }
  }

  private loadPendingChanges(): void {
    try {
      const stored = localStorage.getItem('pending_changes');
      if (stored) {
        const changes = JSON.parse(stored) as PendingChange[];
        changes.forEach(change => this.pendingChanges.set(change.id, change));
      }
    } catch (error) {
      console.error('Failed to load pending changes:', error);
    }
  }

  private async syncPendingChanges(): Promise<void> {
    const changes = this.getPendingChanges();
    
    if (changes.length === 0) {
      console.log('✅ No pending changes to sync');
      return;
    }

    console.log(`🔄 Syncing ${changes.length} pending changes...`);
    
    // Sync logic will be implemented in the sync service
    // This is just a placeholder
  }

  clearAllPendingChanges(): void {
    this.pendingChanges.clear();
    localStorage.removeItem('pending_changes');
  }
}

export default OfflineService.getInstance();