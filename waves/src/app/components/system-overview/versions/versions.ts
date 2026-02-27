import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzIconModule } from 'ng-zorro-antd/icon';

interface SystemVersion {
  name: string;
  description: string;
  version: string;
}
@Component({
  selector: 'app-versions',
  imports: [CommonModule, NzCardModule, NzTagModule, NzIconModule],
  templateUrl: './versions.html',
  styleUrl: './versions.css',
})
export class Versions {
  systems: SystemVersion[] = [
    {
      name: 'TEMPRATURE SENSORS',
      description: 'Handles execution of block flows and manages runtime orchestration.',
      version: 'v2.1.0'
    },
    {
      name: 'TEMPRATURE SENSORS',
      description: 'Manages block creation, configuration and schema validation.',
      version: 'v1.4.3'
    },
    {
      name: 'TEMPRATURE SENSORS',
      description: 'Responsible for file storage, processing and metadata handling.',
      version: 'v3.0.1'
    },
    {
      name: 'TEMPRATURE SENSORS',
      description: 'Handles alerts, logs and system notifications.',
      version: 'v1.2.5'
    }
  ];
}
