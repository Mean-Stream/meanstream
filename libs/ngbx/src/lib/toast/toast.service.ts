import {Injectable, signal} from '@angular/core';
import {Toast} from './toast.interface';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  toasts = signal<Toast[]>([]);

  add(toast: Toast): Toast {
    this.toasts.update(toasts => [...toasts, toast]);
    return toast;
  }

  success(title: string, body: string): Toast {
    return this.add({
      title,
      body,
      class: 'bg-success text-light',
    });
  }

  warn(title: string, body: string): Toast {
    return this.add({
      title,
      body,
      class: 'bg-warning text-dark',
    });
  }

  error(title: string, body: string, error?: any): Toast {
    console.error(error);
    if (error) {
      body += ': ' + (error.error?.message ?? error.message ?? error);
    }
    return this.add({
      title,
      body,
      class: 'bg-danger text-light',
    });
  }

  remove(toast: Toast) {
    this.toasts.update(toasts => toasts.filter(item => item !== toast));
  }
}
