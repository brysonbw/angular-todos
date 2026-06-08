import { Component, ElementRef, input, output, viewChild } from '@angular/core';

@Component({
  selector: 'app-ui-dialog',
  imports: [],
  templateUrl: './dialog.html',
  styleUrl: './dialog.css',
})
export class UIDialog {
  // Props
  public dialogRef = viewChild<ElementRef<HTMLDialogElement>>('dialogRef');
  public closeDialog = output<void>();
  public closeButtonText = input<string>('Close');
  public showFooter = input<boolean>(true);
  public isDialogOpen = false;
  public title!: string | null;

  // Method
  public open(): void {
    this.dialogRef()?.nativeElement.showModal();
    this.isDialogOpen = true;
  }

  public close(): void {
    this.dialogRef()?.nativeElement.close();
    this.isDialogOpen = false;
    this.title = null;
    this.closeDialog.emit();
  }
}
