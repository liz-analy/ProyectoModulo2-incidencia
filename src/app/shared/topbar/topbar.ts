import { ChangeDetectionStrategy, Component, EventEmitter, output } from '@angular/core';

@Component({
  selector: 'app-topbar',
  imports: [],
  templateUrl: './topbar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Topbar { 
  toggleSidebar = output<void>();
  
  emitToggle(){
    this.toggleSidebar.emit();
  }
}
