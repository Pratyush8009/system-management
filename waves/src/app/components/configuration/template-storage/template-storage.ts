import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { NzCardModule } from 'ng-zorro-antd/card';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzTypographyModule } from 'ng-zorro-antd/typography';
import { NzButtonModule } from 'ng-zorro-antd/button';
@Component({
  selector: 'app-template-storage',
  imports: [CommonModule,
    FormsModule,
    NzCardModule,
    NzSelectModule,
    NzGridModule,
    NzTypographyModule,
    NzButtonModule],
  templateUrl: './template-storage.html',
  styleUrl: './template-storage.css',
})
export class TemplateStorage {
  analysisTemplates = [
    { label: 'templateId-648644', value: 'templateId-648644' },
    { label: 'templateId-839201', value: 'templateId-839201' }
  ];

  storageOptions = [
    { label: '200MB', value: 200 },
    { label: '500MB', value: 500 },
    { label: '1GB', value: 1000 }
  ];

  cpuOptions = [
    { label: '1 Core', value: 1 },
    { label: '2 Cores', value: 2 },
    { label: '4 Cores', value: 4 }
  ];

  selectedTemplate = 'templateId-648644';
  selectedStorage = 200;
  selectedCpu = 2;

  previewTemplate(): void {
    console.log('Preview Template:', this.selectedTemplate);
  }
}
