import {Component, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {DarkSwitchComponent, ThemeService, ThemeSwitchComponent} from '@mean-stream/ngbx';

@Component({
  selector: 'nestx-darkmode',
  templateUrl: './darkmode.component.html',
  styleUrls: ['./darkmode.component.css'],
  imports: [
    DarkSwitchComponent,
    ThemeSwitchComponent,
  ],
})
export class DarkmodeComponent {
  readonly sizes = [undefined, 'sm', 'md', 'lg'] as const;
  readonly styles = [undefined, 'icon', 'label'] as const;

  protected themeService = inject(ThemeService);
  protected detectedTheme = toSignal(this.themeService.detectedTheme$);
  protected selectedTheme = toSignal(this.themeService.theme$);
  protected activeTheme = toSignal(this.themeService.activeTheme$);
}
