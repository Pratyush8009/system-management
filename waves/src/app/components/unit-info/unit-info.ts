import { Component, Input, ChangeDetectorRef, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { Router } from '@angular/router';

import { UnitService, Unit as ApiUnit, UpdateUnitDto } from '../../services/unit.service';
import { SystemService, System as ApiSystem, CreateSystemRequest } from '../../services/system.service';

interface SystemDisplay {
  id: string;
  name: string;
  description: string;
  status: 'Active' | 'Inactive' | string;
  createdAt: string;
  subsystemCount: number;
}

@Component({
  selector: 'app-unit-info',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzCardModule,
    NzButtonModule,
    NzFormModule,
    NzInputModule,
    NzTagModule,
    NzGridModule,
    NzModalModule,
    NzIconModule,
    NzEmptyModule,
    NzSpinModule
  ],
  templateUrl: './unit-info.html',
  styleUrl: './unit-info.css'
})
export class UnitInfo implements OnInit, OnChanges {
  @Input() unitId: string = '';

  isEditing = false;
  isModalVisible = false;
  isEditModalVisible = false;
  isLoading = false;
  isLoadingSystems = false;

  // Search properties
  searchTerm: string = '';
  filteredSystemData: SystemDisplay[] = [];

  unit: ApiUnit = {
    _id: '',
    name: '',
    description: '',
    user_id: '',
    system_count: 0,
    createdAt: '',
    updatedAt: ''
  };

  editableUnit: UpdateUnitDto = {
    name: '',
    description: ''
  };

  newSystem: Partial<CreateSystemRequest> = {
    name: '',
    description: '',
    unit_id: '',
    user_id: ''
  };

  systemData: SystemDisplay[] = [];

  constructor(
    private unitService: UnitService,
    private systemService: SystemService,
    private message: NzMessageService,
    private cdr: ChangeDetectorRef,
    private router: Router,

  ) { }

  ngOnInit() {
    if (this.unitId) {
      this.loadUnitDetails();
      this.loadSystems();
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['unitId'] && !changes['unitId'].firstChange && this.unitId) {
      this.loadUnitDetails();
      this.loadSystems();
    }
  }

  loadUnitDetails() {
    this.isLoading = true;
    this.unitService.getUnitById(this.unitId).subscribe({
      next: (response) => {
        if (response.success) {
          this.unit = response.data;
          this.editableUnit = {
            name: this.unit.name,
            description: this.unit.description
          };
          this.message.success('Unit details loaded successfully');
          this.cdr.detectChanges();
        } else {
          this.message.error('Failed to load unit details');
        }
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading unit details:', error);
        this.message.error('Error loading unit details');
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadSystems() {
    this.isLoadingSystems = true;
    this.systemService.getSystemsByUnitId(this.unitId).subscribe({
      next: (response) => {
        if (response && response.data) {
          // Map API response to display format
          this.systemData = response.data.map((system: ApiSystem) => ({
            id: system._id,
            name: system.name,
            description: system.description,
            status: system.status || 'Active',
            createdAt: system.createdAt,
            subsystemCount: system.subsystemcount || 0
          }));

          // Update system count in unit
          this.unit.system_count = this.systemData.length;

          // Initialize filtered data
          this.filterSystems();
        } else {
          this.systemData = [];
          this.filteredSystemData = [];
        }
        this.isLoadingSystems = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading systems:', error);
        this.message.error('Error loading systems');
        this.systemData = [];
        this.filteredSystemData = [];
        this.isLoadingSystems = false;
        this.cdr.detectChanges();
      }
    });
  }

  // Search functionality
  filterSystems(): void {
    if (!this.searchTerm.trim()) {
      this.filteredSystemData = [...this.systemData];
    } else {
      const searchLower = this.searchTerm.toLowerCase().trim();
      this.filteredSystemData = this.systemData.filter(system =>
        system.name.toLowerCase().includes(searchLower) ||
        system.description.toLowerCase().includes(searchLower)
      );
    }
    this.cdr.detectChanges();
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.filterSystems();
  }

  enableEdit() {
    this.editableUnit = {
      name: this.unit.name,
      description: this.unit.description
    };
    this.isEditModalVisible = true;
  }

  saveChanges() {
    if (!this.editableUnit.name || !this.editableUnit.description) {
      this.message.warning('Please fill in all required fields');
      return;
    }

    this.isLoading = true;
    this.unitService.updateUnit(this.unitId, this.editableUnit).subscribe({
      next: (response) => {
        if (response.success) {
          this.unit = response.data;
          this.message.success('Unit updated successfully');
          this.isEditModalVisible = false;
        } else {
          this.message.error('Failed to update unit');
        }
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error updating unit:', error);
        this.message.error('Error updating unit');
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  cancelEdit() {
    this.isEditModalVisible = false;
    this.editableUnit = {
      name: this.unit.name,
      description: this.unit.description
    };
  }

  getTagColor(status: string): string {
    const statusLower = status.toLowerCase();
    return statusLower === 'active' ? 'green' :
      statusLower === 'inactive' ? 'red' :
        statusLower === 'maintenance' ? 'orange' : 'blue';
  }

  // Modal methods
  showAddModal(): void {
    // Get user ID from localStorage
    const userId = localStorage.getItem('currentUserId');

    if (!userId) {
      this.message.error('User ID not found. Please log in again.');
      return;
    }

    this.newSystem = {
      name: '',
      description: '',
      unit_id: this.unitId,
      user_id: userId
    };
    this.isModalVisible = true;
  }

  handleCancel(): void {
    this.isModalVisible = false;
    this.newSystem = {
      name: '',
      description: '',
      unit_id: '',
      user_id: ''
    };
  }

  addSystem(): void {
    if (!this.newSystem.name || !this.newSystem.description) {
      this.message.warning('Please fill in all required fields');
      return;
    }

    // Ensure we have the user ID
    const userId = localStorage.getItem('currentUserId');
    if (!userId) {
      this.message.error('User ID not found. Please log in again.');
      return;
    }

    // Prepare the request data
    const systemData: CreateSystemRequest = {
      name: this.newSystem.name,
      description: this.newSystem.description,
      unit_id: this.unitId,
      user_id: userId
    };

    this.isLoadingSystems = true;
    this.systemService.createSystem(systemData).subscribe({
      next: (response) => {
        if (response && response.data) {
          this.message.success('System created successfully');

          // Add the new system to the display list
          const newSystemDisplay: SystemDisplay = {
            id: response.data._id,
            name: response.data.name,
            description: response.data.description,
            status: response.data.status || 'Active',
            createdAt: response.data.createdAt,
            subsystemCount: response.data.subsystemcount || 0
          };

          this.systemData = [...this.systemData, newSystemDisplay];
          this.unit.system_count = this.systemData.length;

          // Re-apply search filter
          this.filterSystems();

          // Close modal and reset form
          this.handleCancel();
        } else {
          this.message.error('Failed to create system');
        }
        this.isLoadingSystems = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error creating system:', error);
        this.message.error('Error creating system: ' + (error.error?.message || 'Unknown error'));
        this.isLoadingSystems = false;
        this.cdr.detectChanges();
      }
    });
  }

  goToSystem(systemId: string) {
    this.router.navigate(['unit/system/', systemId]);
  }
}