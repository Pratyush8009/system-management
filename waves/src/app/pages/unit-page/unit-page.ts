import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { ReactiveFormsModule, FormsModule } from '@angular/forms'; // Added FormsModule
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzMessageService } from 'ng-zorro-antd/message';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { UnitService, Unit } from '../../services/unit.service';
import { UnitInfo } from '../../components/unit-info/unit-info';
import { RouterModule } from '@angular/router';
import { NzPageHeaderModule } from 'ng-zorro-antd/page-header';

interface UnitCard {
  _id: string;
  name: string;
  description: string;
  system_count: number;
}

@Component({
  selector: 'app-unit-page',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule, // Added FormsModule for ngModel
    HttpClientModule,
    NzCardModule,
    NzButtonModule,
    NzTagModule,
    NzModalModule,
    NzFormModule,
    NzInputModule,
    NzGridModule,
    NzEmptyModule,
    NzSpinModule,
    NzPopconfirmModule,
    NzIconModule,
    NzBreadCrumbModule,
    UnitInfo,
    RouterModule,
    NzPageHeaderModule
  ],
  templateUrl: './unit-page.html',
  styleUrl: './unit-page.css',
})
export class UnitPage implements OnInit {
  userId: string = '';
  isVisible = false;
  isLoading = false;
  deleteLoading: { [key: string]: boolean } = {}; // Track delete loading per unit
  unitForm!: FormGroup;

  units: UnitCard[] = [];
  filteredUnits: UnitCard[] = []; // Added for search results
  searchText: string = ''; // Added for search input
  selectedUnitId: any;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private unitService: UnitService,
    private message: NzMessageService,
    private cdr: ChangeDetectorRef
  ) {
    this.unitForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.userId = params.get('id')!;
      console.log("user id in unit page is :", this.userId);

      // ✅ Restore selected unit from localStorage
      const storedUnitId = localStorage.getItem('selectedUnitId');
      if (storedUnitId) {
        this.selectedUnitId = storedUnitId;
      }
      if (this.userId) {
        this.loadUnits();
      }
    });
  }

  loadUnits(): void {
    this.isLoading = true;

    this.unitService.getUnitsByUserId(this.userId).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.units = response.data.map(unit => ({
          _id: unit._id,
          name: unit.name,
          description: unit.description,
          system_count: unit.system_count || 0,
        }));
        this.filteredUnits = [...this.units]; // Initialize filtered units
        if (this.selectedUnitId) {
          const exists = this.units.some(u => u._id === this.selectedUnitId);
          if (!exists) {
            this.selectedUnitId = null;
            localStorage.removeItem('selectedUnitId');
          }
        }
        console.log("loaded units data:", this.units);
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.isLoading = false;
        this.cdr.detectChanges();

        if (error.status === 404) {
          this.message.warning('No units found');
        } else if (error.status === 0) {
          this.message.error('Unable to connect to server');
        } else {
          this.message.error(error.error?.message || 'Failed to load units');
        }
        console.error('Error loading units:', error);
      }
    });
  }

  // Added search method
  onSearch(): void {
    if (!this.searchText.trim()) {
      this.filteredUnits = [...this.units];
      return;
    }

    const searchLower = this.searchText.toLowerCase().trim();
    this.filteredUnits = this.units.filter(unit =>
      unit.name.toLowerCase().includes(searchLower) ||
      unit.description.toLowerCase().includes(searchLower)
    );
    this.cdr.detectChanges();
  }

  // Added clear search method
  clearSearch(): void {
    this.searchText = '';
    this.filteredUnits = [...this.units];
  }

  showModal(): void {
    this.isVisible = true;
  }

  handleOk(): void {
    if (this.unitForm.valid) {
      this.isLoading = true;

      const newUnit = {
        name: this.unitForm.value.name.toUpperCase(),
        description: this.unitForm.value.description,
        user_id: this.userId
      };

      this.unitService.createUnit(newUnit).subscribe({
        next: (response) => {
          this.isLoading = false;

          // Add new unit to the list
          const unit: UnitCard = {
            _id: response.data._id,
            name: response.data.name,
            description: response.data.description,
            system_count: response.data.system_count || 0,
          };

          this.units = [...this.units, unit];
          this.onSearch(); // Re-apply search filter
          this.unitForm.reset();
          this.isVisible = false;
          this.cdr.detectChanges();

          this.message.success(response.message || 'Unit created successfully');
        },
        error: (error) => {
          this.isLoading = false;
          this.cdr.detectChanges();

          if (error.status === 400) {
            this.message.error('Invalid unit data');
          } else if (error.status === 0) {
            this.message.error('Unable to connect to server');
          } else {
            this.message.error(error.error?.message || 'Failed to create unit');
          }
          console.error('Error creating unit:', error);
        }
      });
    } else {
      // Mark all fields as touched to trigger validation
      Object.values(this.unitForm.controls).forEach(control => {
        control.markAsTouched();
      });
    }
  }

  handleCancel(): void {
    this.isVisible = false;
    this.unitForm.reset();
  }

  deleteUnit(unitId: string): void {
    // Set loading state for this specific unit
    this.deleteLoading[unitId] = true;

    this.unitService.deleteUnit(unitId).subscribe({
      next: (response) => {
        // Remove loading state for this unit
        delete this.deleteLoading[unitId];

        // Remove the deleted unit from the list
        this.units = this.units.filter(unit => unit._id !== unitId);
        this.onSearch(); // Re-apply search filter
        this.message.success(response.message || 'Unit deleted successfully');
        this.loadUnits()
        this.cdr.detectChanges();

      },
      error: (error) => {
        // Remove loading state for this unit
        delete this.deleteLoading[unitId];
        this.cdr.detectChanges();

        if (error.status === 404) {
          this.message.error('Unit not found');
        } else if (error.status === 0) {
          this.message.error('Unable to connect to server');
        } else {
          this.message.error(error.error?.message || 'Failed to delete unit');
        }
        console.error('Error deleting unit:', error);
      }
    });
  }

  isDeleteLoading(unitId: string): boolean {
    return this.deleteLoading[unitId] || false;
  }

  viewUnitDetails(unitId: string): void {
    this.selectedUnitId = unitId;
    localStorage.setItem("selectedUnitId", unitId)

  }

  refreshUnits(): void {
    this.loadUnits();
  }
  goBackToUser() {
    this.router.navigate(['/']);

  }
}