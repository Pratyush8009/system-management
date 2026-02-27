// subsystem-details.ts
import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTooltipModule } from 'ng-zorro-antd/tooltip';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { ActivatedRoute, Router } from '@angular/router';
import { SubsystemService, Subsystem, CreateSubsystemDto } from '../../../services/subsystem.service';
import { NzSpinModule } from 'ng-zorro-antd/spin';

@Component({
  selector: 'app-subsystem-details',
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    NzCardModule,
    NzButtonModule,
    NzModalModule,
    NzInputModule,
    NzIconModule,
    NzTooltipModule,
    NzSwitchModule,
    NzPopconfirmModule,
    NzSpinModule
  ],
  templateUrl: './subsystem-details.html',
  styleUrl: './subsystem-details.css',
  providers: [SubsystemService, NzMessageService]
})
export class SubsystemDetails {
  systemId!: string;
  subsystems: Subsystem[] = [];
  isLoading = false;

  isModalVisible = false;
  isOkLoading = false;
  nameError = false;

  // Delete confirmation modal
  isDeleteModalVisible = false;
  isDeleteLoading = false;
  subsystemToDelete: Subsystem | null = null;

  newSubsystem: CreateSubsystemDto = {
    subsystem_name: '',
    description: '',
    is_top: true,
    is_bottom: false,
    system_id: ''
  };

  constructor(
    private router: Router,
    private activeroute: ActivatedRoute,
    private subsystemService: SubsystemService,
    private message: NzMessageService,
    private cdr: ChangeDetectorRef

  ) { }

  ngOnInit() {
    this.activeroute.paramMap.subscribe(params => {
      this.systemId = params.get('id')!;
      this.newSubsystem.system_id = this.systemId;
      this.loadSubsystems();
    });
  }

  // Load all subsystems for the current system
  loadSubsystems() {
    this.isLoading = true;
    this.subsystemService.getSubsystemsBySystemId(this.systemId).subscribe({
      next: (response) => {
        this.subsystems = response.subsystems;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.message.error('Failed to load subsystems');
        console.error('Error loading subsystems:', error);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  createSubsystem() {
    this.resetForm();
    this.isModalVisible = true;
  }

  configure() {
    this.router.navigate(['unit/system/subsystem/configure/', this.systemId]);
  }

  editSubsystem(subsystem: Subsystem) {
    // You can implement edit functionality here
    console.log('Edit:', subsystem);
  }

  // Show delete confirmation modal
  confirmDelete(subsystem: Subsystem, event: Event) {
    event.stopPropagation();
    this.subsystemToDelete = subsystem;
    this.isDeleteModalVisible = true;
  }

  handleDeleteConfirm() {
    if (!this.subsystemToDelete) return;

    this.isDeleteLoading = true;
    this.subsystemService.deleteSubsystem(this.subsystemToDelete._id!).subscribe({
      next: (response) => {
        this.message.success('Subsystem deleted successfully');
        this.isDeleteModalVisible = false;
        this.subsystemToDelete = null;
        this.isDeleteLoading = false;
        this.loadSubsystems(); // Reload the list
      },
      error: (error) => {
        this.message.error(error.error?.message || 'Failed to delete subsystem');
        console.error('Error deleting subsystem:', error);
        this.isDeleteModalVisible = false;
        this.subsystemToDelete = null;
        this.isDeleteLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // Handle delete cancellation
  handleDeleteCancel() {
    this.isDeleteModalVisible = false;
    this.subsystemToDelete = null;
    this.cdr.detectChanges();
  }

  handleOk() {
    this.validateName();

    if (this.nameError) {
      return;
    }

    this.isOkLoading = true;

    this.subsystemService.createSubsystem(this.newSubsystem).subscribe({
      next: (response) => {
        this.message.success('Subsystem created successfully');
        this.isOkLoading = false;
        this.isModalVisible = false;
        this.loadSubsystems(); // Reload the list
        console.log('Subsystem created:', response);
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.message.error(error.error?.message || 'Failed to create subsystem');
        this.isOkLoading = false;
        this.cdr.detectChanges();
        console.error('Error creating subsystem:', error);
      }
    });
  }

  handleCancel() {
    this.isModalVisible = false;
    this.cdr.detectChanges();
  }

  validateName() {
    this.nameError = !this.newSubsystem.subsystem_name || this.newSubsystem.subsystem_name.trim() === '';
  }

  resetForm() {
    this.newSubsystem = {
      subsystem_name: '',
      description: '',
      is_top: true,
      is_bottom: false,
      system_id: this.systemId
    };
    this.nameError = false;
  }
}