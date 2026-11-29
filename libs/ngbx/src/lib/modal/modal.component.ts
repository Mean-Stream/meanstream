import {AfterViewInit, Component, inject, input, OnDestroy, output, TemplateRef, viewChild} from '@angular/core';
import {ActivatedRoute, NavigationExtras, Router} from '@angular/router';
import {NgbModal, NgbModalRef} from '@ng-bootstrap/ng-bootstrap';

const DESTROY = Symbol();

@Component({
  selector: 'ngbx-modal',
  exportAs: 'modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
})
export class ModalComponent implements AfterViewInit, OnDestroy {
  size = input<'sm' | 'lg' | 'xl' | string>();
  scrollable = input<boolean>();
  locked = input<boolean>();

  back = input<any[]>([{outlets: {modal: null}}]);
  backOptions = input<NavigationExtras>();

  modal = viewChild.required<TemplateRef<any>>('modal');
  openModal?: NgbModalRef;

  modalClose = output<any>();

  private modalService = inject(NgbModal);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  ngAfterViewInit() {
    this.openModal = this.modalService.open(this.modal(), {
      ariaLabelledBy: 'title',
      size: this.size(),
      scrollable: this.scrollable(),
      beforeDismiss: () => !this.locked(),
    });

    const handler = (result: any) => {
      if (result === DESTROY) {
        this.modalClose.emit(undefined);
      } else {
        this.router.navigate(
          this.back(),
          this.backOptions() ?? {relativeTo: this.route}
        );
        this.modalClose.emit(result);
      }
    };
    this.openModal.result.then(handler, handler);
  }

  ngOnDestroy(): void {
    this.openModal?.dismiss(DESTROY);
  }

  close(event?: any): void {
    this.openModal?.close(event);
  }
}
