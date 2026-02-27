import { Component } from '@angular/core';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
interface SystemInfo {
  name: string;
  id: string;
  version: string;
  blockCount: number;
  flowCount: number;
  createdAt: string;
  updatedAt: string;
  active: boolean;
}

@Component({
  selector: 'app-system-summary',
  imports: [NzCardModule, NzSwitchModule, NzSelectModule, NzDescriptionsModule, NzDividerModule, FormsModule, CommonModule],
  templateUrl: './system-summary.html',
  styleUrls: ['./system-summary.css']  // Fixed: styleUrl to styleUrls
})
export class SystemSummary {
  versions = [
    { label: 'v0 (Current)', value: 'v0' },
    { label: 'v1', value: 'v1' },
    { label: 'v2', value: 'v2' }
  ];

  system: SystemInfo = {
    name: 'CYCLIC POWER PLANT',
    id: '87594798769847937',
    version: 'v0',
    blockCount: 3,
    flowCount: 3,
    createdAt: '26/01/2000',
    updatedAt: '26/01/2000',
    active: true
  };

  onVersionChange(version: string): void {
    console.log('Selected version:', version);
    this.system.version = version;
  }

  onStatusChange(value: boolean): void {
    console.log('System Active:', value);
    this.system.active = value;
  }
}