import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { ActivatedRoute } from '@angular/router';
import { SystemService } from '../../../services/system.service';
@Component({
  selector: 'app-system-info',
  imports: [
    CommonModule,
    FormsModule,
    NzButtonModule,
    NzDividerModule,
    NzModalModule,
    NzInputModule,
    NzSelectModule,
    NzSpinModule
  ],
  templateUrl: './system-info.html',
  styleUrl: './system-info.css',
})
export class SystemInfo {
  systemId!: string;
  loading = true; // Add loading state

  system = {
    name: '',
    version: '',
    subsystemCount: 0,
    userId: '',
    updatedAt: '',
    id: "",
    flowCount: 0,
    unitId: '',
    createdAt: '',
    description: '',
    status: 'inactive'
  };

  isModalVisible = false;
  isOkLoading = false;

  editData = {
    name: '',
    description: '',
    status: ''
  };

  constructor(
    private route: ActivatedRoute,
    private systemService: SystemService,
    private message: NzMessageService,
    private cdr: ChangeDetectorRef

  ) { }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.systemId = params.get('id')!;
      console.log("system id", this.systemId);
      if (this.systemId) {
        this.loadSystemDetails();
      }
    });
  }

  loadSystemDetails() {
    this.loading = true;
    this.systemService.getSystemById(this.systemId).subscribe({
      next: (response) => {
        const apiData = response.data;
        // Map API response to your component's system object
        this.system = {
          name: apiData.name,
          version: apiData.version,
          subsystemCount: apiData.subsystemcount,
          userId: apiData.user_id,
          updatedAt: this.formatDate(apiData.updatedAt),
          id: apiData._id,
          flowCount: apiData.flowcount,
          unitId: apiData.unit_id,
          createdAt: this.formatDate(apiData.createdAt),
          description: apiData.description,
          status: apiData.status.toLowerCase()
        };
        this.loading = false;
        console.log('System details loaded:', this.system);
        this.cdr.detectChanges(); // Manually trigger change detection

      },
      error: (error) => {
        this.loading = false;
        this.cdr.detectChanges(); // Manually trigger change detection
        this.message.error('Failed to load system details');
        console.error('Error loading system:', error);
      }
    });
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB'); // Format as DD/MM/YYYY
  }

  editSystem() {
    // Populate edit data with current system values
    this.editData = {
      name: this.system.name,
      description: this.system.description,
      status: this.system.status
    };

    this.isModalVisible = true;
  }

  handleOk() {
    this.isOkLoading = true;

    // Prepare update data (only send fields that might have changed)
    const updateData: any = {};

    if (this.editData.name !== this.system.name) {
      updateData.name = this.editData.name;
    }

    if (this.editData.description !== this.system.description) {
      updateData.description = this.editData.description;
    }

    if (this.editData.status !== this.system.status) {
      // Note: API expects status with capital first letter? Check your API
      updateData.status = this.editData.status.charAt(0).toUpperCase() + this.editData.status.slice(1);
    }

    // If no changes, just close the modal
    if (Object.keys(updateData).length === 0) {
      this.isOkLoading = false;
      this.isModalVisible = false;
      this.message.info('No changes were made');
      this.cdr.detectChanges(); // Manually trigger change detection

      return;
    }

    // Call API to update system
    this.systemService.updateSystem(this.systemId, updateData).subscribe({
      next: (response) => {
        // Update local system object with response data
        const updatedData = response.data;
        this.system = {
          ...this.system,
          name: updatedData.name,
          description: updatedData.description,
          status: updatedData.status.toLowerCase(),
          updatedAt: this.formatDate(updatedData.updatedAt)
        };

        this.isOkLoading = false;
        this.isModalVisible = false;
        this.message.success('System updated successfully');
        console.log('System updated:', this.system);
        this.cdr.detectChanges(); // Manually trigger change detection

      },
      error: (error) => {
        this.isOkLoading = false;
        this.cdr.detectChanges(); // Manually trigger change detection

        this.message.error('Failed to update system');
        console.error('Error updating system:', error);
      }
    });
  }

  handleCancel() {
    this.isModalVisible = false;
  }
}