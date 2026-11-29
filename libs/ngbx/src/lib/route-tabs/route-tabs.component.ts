import {Component, inject, input} from '@angular/core';
import {ActivatedRoute, Route, RouterLink} from '@angular/router';
import {NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkBase} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'ngbx-route-tabs',
  templateUrl: './route-tabs.component.html',
  styleUrls: ['./route-tabs.component.scss'],
  imports: [
    NgbNav,
    NgbNavItem,
    NgbNavItemRole,
    NgbNavLink,
    NgbNavLinkBase,
    RouterLink,
  ],
})
export class RouteTabsComponent {
  routes = input.required<Route[]>();
  active = input<string>();
  newBadgeClass = input('badge text-white bg-primary bg-gradient-primary');

  protected route = inject(ActivatedRoute);
}
