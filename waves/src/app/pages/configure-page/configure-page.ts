import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnInit,
  EventEmitter, Output
} from '@angular/core';
import { ChangeDetectorRef } from '@angular/core'; // 1. Add this import
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { newInstance, BrowserJsPlumbInstance, Connection } from '@jsplumb/browser-ui';
import { ActivatedRoute, Router } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzSplitterModule } from 'ng-zorro-antd/splitter';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTooltipModule } from 'ng-zorro-antd/tooltip';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { Logs, FlowLog } from '../../components/logs/logs';
import { BlockConfigPannel } from '../../components/right-side-panel/block-config-pannel/block-config-pannel';
import { HostListener } from '@angular/core';


interface NodeModel {
  id: string;
  name: string;
  type: string;
  position: { x: number; y: number };
  source: boolean;
  target: boolean;
}
interface SavedFlow {
  flowId: string;
  systemId: string;
  name: string;
  description: string;
  nodes: NodeModel[];
  connections: {
    sourceId: string;
    targetId: string;
  }[];
}

@Component({
  selector: 'app-configure-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzButtonModule,
    NzBreadCrumbModule,
    NzSplitterModule,
    NzIconModule,
    NzTooltipModule,
    Logs,
    BlockConfigPannel,
    NzDividerModule,
    NzModalModule,
  ],
  templateUrl: './configure-page.html',
  styleUrl: './configure-page.css'
})
export class ConfigurePage implements AfterViewInit, OnInit {
  @Output() fullscreenChange = new EventEmitter<boolean>();
  @ViewChild('container') container!: ElementRef;

  // node variables
  instance!: BrowserJsPlumbInstance;
  selectedNode: NodeModel | null = null;
  systemId!: string;
  logs: FlowLog[] = [];
  isFullscreen: any;
  is_log: boolean = false
  showFlow: any

  // Context Menu varibales
  isContextMenuVisible = false;
  contextMenuPosition = { x: 0, y: 0 };
  contextMenuNode: NodeModel | null = null;


  //==========MOCK DATA===========//
  systemNodes: NodeModel[] = [
    { id: 'input', name: 'Input', type: "input", position: { x: 0, y: 0 }, source: true, target: false },
    { id: 'output', name: 'Output', type: "output", position: { x: 0, y: 0 }, source: false, target: true }
  ];

  blockNodes: NodeModel[] = [
    { id: 'process', name: 'Custom Block', type: "block", position: { x: 0, y: 0 }, source: true, target: true },
  ];

  blockPalet: NodeModel[] = [
    { id: 'block-39874', name: 'Block-1', type: "block", position: { x: 0, y: 0 }, source: true, target: true },
    { id: 'block-39878', name: 'Block-2', type: "block", position: { x: 0, y: 0 }, source: true, target: true },
    { id: 'block-39873', name: 'Block-3', type: "block", position: { x: 0, y: 0 }, source: true, target: true },
    { id: 'block-39872', name: 'Block-4', type: "block", position: { x: 0, y: 0 }, source: true, target: true },

  ];
  savedBlocks: NodeModel[] = [

  ]

  saveFlow = { "flowId": "flow-1771933423464", "name": "Store Block", "description": "", "systemId": "69956cf2e5d337971f524332", "nodes": [{ "id": "input-1771933432114", "name": "Input", "type": "input", "position": { "x": 37, "y": 76 }, "source": true, "target": false }, { "id": "process-1771933433838", "name": "Custom Block", "type": "block", "position": { "x": 246, "y": 37 }, "source": true, "target": true }, { "id": "output-1771933436193", "name": "Output", "type": "output", "position": { "x": 585, "y": 66 }, "source": false, "target": true }, { "id": "process-1772084454506", "name": "Custom Block", "type": "block", "position": { "x": 289, "y": 217 }, "source": true, "target": true }, { "id": "process-1772084456256", "name": "Custom Block", "type": "block", "position": { "x": 595, "y": 274 }, "source": true, "target": true }, { "id": "block-39874-1772085179078", "name": "Block-1", "type": "block", "position": { "x": 314, "y": 320 }, "source": true, "target": true }, { "id": "block-39878-1772086770691", "name": "Block-2", "type": "block", "position": { "x": 424, "y": 401 }, "source": true, "target": true }], "connections": [{ "sourceId": "input-1771933432114", "targetId": "process-1771933433838" }, { "sourceId": "process-1771933433838", "targetId": "process-1772084454506" }, { "sourceId": "process-1772084454506", "targetId": "block-39874-1772085179078" }, { "sourceId": "process-1772084456256", "targetId": "output-1771933436193" }, { "sourceId": "block-39874-1772085179078", "targetId": "process-1772084456256" }] }

  flowNodes: NodeModel[] = [];
  draggedNode: NodeModel | null = null;
  draggedFlow: SavedFlow | null = null;

  constructor(private router: Router, private route: ActivatedRoute, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.systemId = params.get('id')!;
    });
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.initJsPlumb();
    });
    this.loadSavedFlow(this.saveFlow)

  }

  private initJsPlumb() {
    this.instance = newInstance({
      container: this.container.nativeElement
    });

    this.instance.importDefaults({
      connector: 'Bezier',
      paintStyle: { stroke: '#4a4a4a', strokeWidth: 2 },
      endpoint: { type: 'Dot', options: { radius: 5 } },
      endpointStyle: { fill: '#4a4a4a' }
    });
  }

  // ================= DRAG FROM LIBRARY =================

  onDragStart(event: DragEvent, node: NodeModel) {

    this.draggedNode = node;
    event.dataTransfer?.setData('text/plain', node.id); // required
  }



  onDragOver(event: DragEvent) {
    event.preventDefault();
  }

  onDrop(event: DragEvent) {

    event.preventDefault();
    if (!this.draggedNode) return;

    const rect = this.container.nativeElement.getBoundingClientRect();

    const newNode: NodeModel = {
      ...this.draggedNode,
      id: this.draggedNode.id + '-' + Date.now(),
      position: {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
      }
    };

    this.flowNodes.push(newNode);

    setTimeout(() => {
      this.setupNode(newNode);
    });

    this.draggedNode = null;
  }

  private setupNode(node: NodeModel) {
    const el = document.getElementById(node.id);

    if (!el) {
      console.warn(`Element with ID ${node.id} not found in DOM!`);
      return;
    }
    this.instance.manage(el);
    this.instance.setDraggable(el, true);
    if (node.source) {
      this.instance.addEndpoint(el, {
        endpoint: { type: 'Dot', options: { radius: 5 } },
        paintStyle: { fill: '#4a4a4a' },
        anchor: 'Right',
        source: true,
        maxConnections: -1,
        uuid: `${node.id}-right`
      });
    }
    if (node.target) {
      this.instance.addEndpoint(el, {
        endpoint: { type: 'Dot', options: { radius: 5 } },
        paintStyle: { fill: '#4a4a4a' },
        anchor: 'Left',
        target: true,
        maxConnections: -1,
        uuid: `${node.id}-left`
      });
    }
  }

  open(node: NodeModel) {
    this.selectedNode = node;

  }

  //====================CONTEXT MENU METHODS===================//

  openContextMenu(event: MouseEvent, node: NodeModel) {
    event.preventDefault(); // disable browser menu

    this.contextMenuNode = node;
    this.contextMenuPosition = {
      x: event.clientX,
      y: event.clientY
    };

    this.isContextMenuVisible = true;
  }

  // Close menu on outside click
  @HostListener('document:click')
  closeContextMenu() {
    this.isContextMenuVisible = false;
  }

  deleteNode() {
    if (!this.contextMenuNode) return;

    const el = document.getElementById(this.contextMenuNode.id);

    if (el) {
      this.instance.removeAllEndpoints(el);  // ✅ pass element
      this.instance.unmanage(el);
    }

    this.flowNodes = this.flowNodes.filter(
      n => n.id !== this.contextMenuNode!.id
    );

    this.isContextMenuVisible = false;
  }

  renameNode() {
    if (!this.contextMenuNode) return;

    const newName = prompt('Enter new name:', this.contextMenuNode.name);
    if (newName) {
      this.contextMenuNode.name = newName;
    }

    this.isContextMenuVisible = false;
  }

  viewDetails() {
    if (!this.contextMenuNode) return;

    this.open(this.contextMenuNode);   // ✅ correct

    this.isContextMenuVisible = false;
  }

  duplicateNode() {
    if (!this.contextMenuNode) return;

    const original = this.contextMenuNode;

    const newNode: NodeModel = {
      ...JSON.parse(JSON.stringify(original)),
      id: Date.now().toString(),
      position: {
        x: original.position.x + 40,
        y: original.position.y + 40
      }
    };

    this.flowNodes.push(newNode);

    setTimeout(() => {
      this.setupNode(newNode);
    });

    this.isContextMenuVisible = false;
  }
  createFlow() {

  }
  saveBlock() {
    if (!this.contextMenuNode) return;

    const original = this.contextMenuNode;

    const newNode: NodeModel = {
      ...JSON.parse(JSON.stringify(original)),
      id: Date.now().toString(),
      position: {
        x: original.position.x + 40,
        y: original.position.y + 40
      }
    };

    this.savedBlocks.push(newNode);

  }






  // =============FLOW MANAGEMENT RELATED METHODS=============//

  loadSavedFlow(flow: SavedFlow) {
    this.clearCanvas();

    this.flowNodes = JSON.parse(JSON.stringify(flow.nodes));

    this.cdr.detectChanges();

    // Wait for DOM render
    setTimeout(() => {
      // Setup nodes first
      this.flowNodes.forEach(node => {
        this.setupNode(node);
      });

      // Then connect using UUIDs
      setTimeout(() => {
        flow.connections.forEach(conn => {
          this.instance.connect({
            uuids: [
              `${conn.sourceId}-right`,
              `${conn.targetId}-left`
            ]
          });
        });
      }, 100);
    }, 0);
  }



  saveCurrentFlow() {


    const raw = this.instance.getConnections();

    let connectionsArray: Connection[];

    if (Array.isArray(raw)) {
      connectionsArray = raw;
    } else {
      connectionsArray = Object.values(raw);
    }

    const latestConnections = connectionsArray.map((conn: Connection) => ({
      sourceId: conn.sourceId as string,
      targetId: conn.targetId as string
    }));

    // ✅ Get latest node positions
    const nodesWithCurrentPositions = this.flowNodes.map(node => {
      const el = document.getElementById(node.id);
      return {
        ...node,
        position: {
          x: el ? el.offsetLeft : node.position.x,
          y: el ? el.offsetTop : node.position.y
        }
      };
    });


    this.saveFlow.nodes = nodesWithCurrentPositions;
    this.saveFlow.connections = latestConnections;

    alert('Flow saved successfully!');
    console.log("SAVED FLOW IS :", this.saveFlow);
    console.log("Saved block is :", this.savedBlocks)
    this.showFlow = JSON.stringify(this.saveFlow);
  }





  //================COMMON  METHODS===============//
  toggleFullscreen() {
    this.isFullscreen = !this.isFullscreen;
    this.fullscreenChange.emit(this.isFullscreen);
  }
  clearCanvas() {
    if (!this.instance) return;

    this.flowNodes.forEach(node => {
      const el = document.getElementById(node.id);
      if (el) this.instance.unmanage(el);
    });

    this.instance.deleteEveryConnection();
    this.flowNodes = [];
    this.selectedNode = null;
    this.cdr.detectChanges();
  }

}
