import {Component, computed, inject, ChangeDetectionStrategy} from '@angular/core';
import {AuthService} from '../services/auth-service';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.css',
})
export class Home {
  private authService: AuthService = inject(AuthService);
  currentUser = computed(() =>
    this.authService.currentUser()
  );

}
