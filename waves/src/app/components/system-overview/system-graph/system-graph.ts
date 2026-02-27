import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzProgressModule } from 'ng-zorro-antd/progress';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzDividerModule } from 'ng-zorro-antd/divider';

@Component({
  selector: 'app-system-graph',
  imports: [
    CommonModule,
    NzCardModule,
    NzProgressModule,
    NzGridModule,
    NzIconModule,
    NzDividerModule
  ],
  templateUrl: './system-graph.html',
  styleUrl: './system-graph.css',
})
export class SystemGraph {
  totalUpload = 218;

  alerts = [
    { label: 'Critical', value: 17, color: '#ff4d4f' },
    { label: 'Medium', value: 3, color: '#faad14' },
    { label: 'Low', value: 5, color: '#52c41a' }
  ];

  cpuUsage = 75;
  storageUsage = 0;
}
