import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTypographyModule } from 'ng-zorro-antd/typography';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalService } from 'ng-zorro-antd/modal';

import { SystemSchemaService, SystemSchemaField } from '../../../services/systemSchema.service';

interface AppStateField {
  _id?: string;
  fieldName: string;
  dataType: string;
  type: 'input' | 'output';
  isRequired: boolean;
  defaultValue: any;
  isEditing?: boolean;
  originalData?: any;
}

@Component({
  selector: 'app-system-schema',
  imports: [
    CommonModule,
    FormsModule,
    NzTableModule,
    NzButtonModule,
    NzInputModule,
    NzSelectModule,
    NzSwitchModule,
    NzIconModule,
    NzTypographyModule
  ],
  templateUrl: './system-schema.html',
  styleUrl: './system-schema.css',
})
export class SystemSchema {
  searchText = '';
  systemId!: string;
  isLoading = false;
  initialLoadComplete = false; // Add this flag

  dataTypes = ['string', 'number', 'boolean', 'date', 'float', 'object', 'array', 'null'];

  typeOptions: ('input' | 'output')[] = ['input', 'output'];

  appStateFields: AppStateField[] = [];

  constructor(
    private activeroute: ActivatedRoute,
    private systemSchemaService: SystemSchemaService,
    private message: NzMessageService,
    private modal: NzModalService,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.activeroute.paramMap.subscribe(params => {
      this.systemId = params.get('id')!;
      console.log("System id in system schema component is:", this.systemId);
      if (this.systemId) {
        // Use setTimeout to avoid ExpressionChangedAfterItHasBeenCheckedError
        setTimeout(() => {
          this.loadSchemaFields();
        });
      }
    });
  }

  loadSchemaFields() {
    this.isLoading = true;
    this.systemSchemaService.getSystemSchemaFields(this.systemId).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.appStateFields = response.data.map(field => ({
            _id: field._id,
            fieldName: field.fieldName,
            dataType: field.dataType,
            type: field.type,
            isRequired: field.is_required,
            defaultValue: field.default_value,
            isEditing: false
          }));
        }
        this.isLoading = false;
        this.initialLoadComplete = true;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading schema fields:', error);
        this.message.error('Failed to load schema fields');
        this.isLoading = false;
        this.initialLoadComplete = true;
        this.cdr.detectChanges();
      }
    });
  }

  addField() {
    const newField: AppStateField = {
      fieldName: '',
      dataType: 'string',
      type: 'input',
      isRequired: false,
      defaultValue: '',
      isEditing: true
    };
    this.appStateFields = [...this.appStateFields, newField];
    this.cdr.detectChanges();
  }

  saveField(field: AppStateField, index: number) {
    if (!field.fieldName || field.fieldName.trim() === '') {
      this.message.error('Field name is required');
      return;
    }

    if (field._id) {
      const updateData: Partial<SystemSchemaField> = {
        fieldName: field.fieldName,
        dataType: field.dataType as any,
        type: field.type,
        is_required: field.isRequired,
        default_value: field.defaultValue
      };

      this.systemSchemaService.updateSchemaField(field._id, updateData).subscribe({
        next: (response) => {
          if (response.success) {
            this.message.success('Field updated successfully');
            field.isEditing = false;
            if (response.data) {
              field._id = response.data._id;
            }
            this.cdr.detectChanges();
          }
        },
        error: (error) => {
          console.error('Error updating field:', error);
          this.message.error('Failed to update field');
        }
      });
    } else {
      const createData = {
        fieldName: field.fieldName,
        dataType: field.dataType,
        system_id: this.systemId,
        type: field.type,
        is_required: field.isRequired,
        default_value: field.defaultValue
      };

      this.systemSchemaService.createSchemaField(createData).subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.message.success('Field created successfully');
            this.appStateFields[index] = {
              ...field,
              _id: response.data._id,
              isEditing: false
            };
            this.appStateFields = [...this.appStateFields];
            this.cdr.detectChanges();
          }
        },
        error: (error) => {
          console.error('Error creating field:', error);
          this.message.error('Failed to create field');
        }
      });
    }
  }

  deleteField(index: number) {
    const field = this.appStateFields[index];

    if (!field._id) {
      this.appStateFields.splice(index, 1);
      this.appStateFields = [...this.appStateFields];
      this.cdr.detectChanges();
      return;
    }

    this.modal.confirm({
      nzTitle: 'Confirm Delete',
      nzContent: 'Are you sure you want to delete this field?',
      nzOkText: 'Yes',
      nzOkType: 'primary',
      nzOkDanger: true,
      nzOnOk: () => {
        this.systemSchemaService.deleteSchemaField(field._id!).subscribe({
          next: (response) => {
            this.message.success('Field deleted successfully');
            this.appStateFields.splice(index, 1);
            this.appStateFields = [...this.appStateFields];
            this.cdr.detectChanges();
          },
          error: (error) => {
            console.error('Error deleting field:', error);
            this.message.error('Failed to delete field');
          }
        });
      },
      nzCancelText: 'No'
    });
  }

  cancelEdit(field: AppStateField, index: number) {
    if (!field._id) {
      this.appStateFields.splice(index, 1);
    } else {
      field.isEditing = false;
      this.loadSchemaFields(); // Reload to get original data
    }
    this.appStateFields = [...this.appStateFields];
    this.cdr.detectChanges();
  }

  editField(field: AppStateField) {
    field.isEditing = true;
    field.originalData = { ...field };
    this.cdr.detectChanges();
  }

  isFieldDisabled(field: AppStateField): boolean {
    return !!(field._id && !field.isEditing);
  }

  get filteredFields() {
    if (!this.searchText) return this.appStateFields;
    return this.appStateFields.filter(f =>
      f.fieldName?.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}