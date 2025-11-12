import { ChangeDetectionStrategy, Component, EventEmitter, inject, output, signal } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { User } from '../../pages/user/interfaces/user.interface';

@Component({
  selector: 'app-topbar',
  imports: [],
  templateUrl: './topbar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Topbar {
  authService = inject(AuthService);

  user = signal<User | null>(this.authService.currentUserValue);

  constructor() {
    this.authService.currentUser.subscribe(u => this.user.set(u));
  }

  emitToggle() {
  }
}