import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { TextFieldComponent } from './text-field/text-field.component';
import { EmailFieldComponent } from './email-field/email-field.component';
import { MobileFieldComponent } from './mobile-field/mobile-field.component';


@NgModule({
  declarations: [
    TextFieldComponent,
    EmailFieldComponent,
    MobileFieldComponent
  ],
  imports: [
    BrowserModule
  ],
  exports: [
    TextFieldComponent
  ],
  providers: [],
})
export class PartialsModule { }
