import {Routes} from '@angular/router';
import {unidentifiedGuard} from '../guards/unidentified-guard';
import {authGuard} from '../guards/auth-guard';
import {Login} from '../login/login';
import {Register} from '../register/register';
import {Profile} from '../profile/profile';
import {Users} from '../users/users';
import {Home} from '../home/home';
import {Verify} from '../verify/verify';
import {ForgotPassword} from '../forgot-password/forgot-password';
import {SetPassword} from '../set-password/set-password';

export const routes: Routes = [
  {path: 'login', component: Login, canActivate: [unidentifiedGuard]},
  {path: 'register', component: Register, canActivate: [unidentifiedGuard]},
  {path: 'verify', component: Verify, canActivate: [unidentifiedGuard]},
  {path: 'forgot-password', component: ForgotPassword, canActivate: [unidentifiedGuard]},
  {path: 'home', component: Home, canActivate: [authGuard]},
  {path: 'profile/:id', component: Profile, canActivate: [authGuard]},
  {path: 'set-password', component: SetPassword, canActivate: [unidentifiedGuard]},
  {path: 'users', component: Users, canActivate: [authGuard]},
  {path: '**', redirectTo: 'login', pathMatch: 'full'}
];
