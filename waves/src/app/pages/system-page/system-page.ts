import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// NG-ZORRO
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzTooltipModule } from 'ng-zorro-antd/tooltip';
import { NzPageHeaderModule } from 'ng-zorro-antd/page-header';
import { NzDividerModule } from 'ng-zorro-antd/divider';
// Components
import { SubsystemDetails } from '../../components/configuration/subsystem-details/subsystem-details';
import { SystemInfo } from '../../components/system-overview/system-info/system-info';
import { SystemSchema } from '../../components/configuration/system-schema/system-schema';
import { ConfigurePage } from '../configure-page/configure-page';
import { FlowEditor } from '../flow-editor/flow-editor';
import { SystemSummary } from '../../components/configuration/system-summary/system-summary';
import { TemplateStorage } from '../../components/configuration/template-storage/template-storage';
import { SystemGraph } from '../../components/system-overview/system-graph/system-graph';
import { Versions } from '../../components/system-overview/versions/versions';
import { Deploy } from '../../components/deploy/deploy';

@Component({
  selector: 'app-system-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzTabsModule,
    NzButtonModule,
    NzIconModule,
    NzBreadCrumbModule,
    NzTooltipModule,
    SubsystemDetails,
    ConfigurePage,
    SystemInfo,
    SystemSchema,
    FlowEditor,
    NzPageHeaderModule,
    SystemSummary,
    TemplateStorage,
    SystemGraph,
    Versions,
    NzDividerModule,
    Deploy
  ],
  templateUrl: './system-page.html',
  styleUrl: './system-page.css',
})
export class SystemPage implements OnInit {
  systemId!: string;
  userId!: any;
  selectedTabIndex = 0;
  isFullScreen = false;
  isConfigFullscreen = false;
  isFlowMode = false;

  sampleTests = [
    { name: 'Connection Test', status: 'passed', icon: 'check-circle' },
    { name: 'Data Flow Test', status: 'passed', icon: 'check-circle' },
    { name: 'Performance Test', status: 'pending', icon: 'sync' },
    { name: 'Security Test', status: 'failed', icon: 'close-circle' },
    { name: 'Integration Test', status: 'pending', icon: 'sync' }
  ];

  constructor(private route: ActivatedRoute, private router: Router) {
    this.userId = localStorage.getItem("currentUserId");

  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.systemId = params.get('id')!;
    });
  }

  goBackToUnit() {
    this.router.navigate(['unit', this.userId]);
  }
  onFullscreenChange(isFullscreen: boolean) {
    this.isFullScreen = isFullscreen;
  }

  setActiveTab(index: number) {
    this.selectedTabIndex = index;
  }
  toggleEditor() {
    this.isFlowMode = !this.isFlowMode
  }

}