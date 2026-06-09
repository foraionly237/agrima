import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService, Language } from '../../services/language.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  template: `
    <footer class="bg-gray-900 text-gray-300 mt-10">
      <!-- Services -->
      <div class="bg-gray-800 px-4 py-4">
        <div class="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="flex flex-col items-center text-center gap-1.5">
            <span class="flex items-center justify-center w-10 h-10"><img width="34" height="34" src="assets/icones/livraison.webp" alt="delivery"/></span>
            <div>
              <h4 class="font-bold text-white">{{ 'footer.delivery_title' | translate }}</h4>
              <p class="text-sm">{{ 'footer.delivery_desc' | translate }}</p>
            </div>
          </div>
          <div class="flex flex-col items-center text-center gap-1.5">
            <span class="flex items-center justify-center w-10 h-10"><img width="34" height="34" src="assets/icones/protect.webp" alt="secured-payment"/></span>
            <div>
              <h4 class="font-bold text-white">{{ 'footer.payment_title' | translate }}</h4>
              <p class="text-sm">{{ 'footer.payment_desc' | translate }}</p>
            </div>
          </div>
          <div class="flex flex-col items-center text-center gap-1.5">
            <span class="flex items-center justify-center w-10 h-10"><img width="34" height="34" src="assets/icones/support.webp" alt="online-support--v5"/></span>
            <div>
              <h4 class="font-bold text-white">{{ 'footer.support_title' | translate }}</h4>
              <p class="text-sm">{{ 'footer.support_desc' | translate }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Contenu principal -->
      <div class="container mx-auto px-4 py-8">
        <div class="grid grid-cols-5 gap-6 mb-6">
          <div>
            <h4 class="text-white font-bold mb-4">{{ 'footer.about' | translate }}</h4>
            <ul class="space-y-1.5 text-sm">
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.about_us' | translate }}</a></li>
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.values' | translate }}</a></li>
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.careers' | translate }}</a></li>
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.blog' | translate }}</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-white font-bold mb-3">{{ 'footer.client_service' | translate }}</h4>
            <ul class="space-y-1.5 text-sm">
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.help_center' | translate }}</a></li>
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.contact' | translate }}</a></li>
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.returns' | translate }}</a></li>
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.shipping' | translate }}</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-white font-bold mb-3">{{ 'footer.sellers' | translate }}</h4>
            <ul class="space-y-1.5 text-sm">
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.become_seller' | translate }}</a></li>
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.selling_tools' | translate }}</a></li>
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.marketing' | translate }}</a></li>
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.resources' | translate }}</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-white font-bold mb-4">{{ 'footer.legal' | translate }}</h4>
            <ul class="space-y-2 text-sm">
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.terms' | translate }}</a></li>
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.privacy' | translate }}</a></li>
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.cookies' | translate }}</a></li>
              <li><a href="#" class="hover:text-alibaba-red">{{ 'footer.notices' | translate }}</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-white font-bold mb-4">{{ 'footer.connect' | translate }}</h4>
            <div class="space-y-3">
              <p class="text-sm mb-3">{{ 'footer.follow_us' | translate }}</p>
              <div class="flex gap-3 text-2xl">
                <a href="#" class="hover:text-alibaba-red"><img width="30" height="30" src="https://img.icons8.com/3d-fluency/94/facebook-logo.webp" alt="facebook-logo"/></a>
                <a href="#" class="hover:text-alibaba-red"><img width="30" height="30" src="https://img.icons8.com/3d-fluency/94/linkedin--v2.webp" alt="linkedin--v2"/></a>
                <a href="#" class="hover:text-alibaba-red"><img width="30" height="30" src="https://img.icons8.com/3d-fluency/94/instagram-new.webp" alt="instagram-new"/></a>
                <a href="#" class="hover:text-alibaba-red"><img width="30" height="30" src="https://img.icons8.com/3d-fluency/94/youtube-play.webp" alt="youtube-play"/></a>
              </div>
            </div>
          </div>
        </div>

        <!-- Bas de page -->
        <div class="border-t border-gray-700 pt-5 flex justify-between items-center text-sm">
          <div>
            <select 
              [value]="currentLang"
              (change)="onLanguageChange($event)"
              class="bg-gray-800 text-gray-300 border border-gray-600 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer">
              <option value="fr">Français</option>
              <option value="ar">العربية</option>
              <option value="en">English</option>
            </select>
          </div>
          <div>{{ 'footer.rights' | translate }}</div>
          <div class="flex gap-3">
            <span>{{ 'footer.cameroon' | translate }}</span>
            <span>{{ 'footer.accepts' | translate }}: <img width="24" height="24" src="assets/images/om_logo.webp" alt="Orange Money" class="inline mx-1"/> Orange Money | <img width="24" height="24" src="assets/images/momo_logo.webp" alt="MTN MoMo" class="inline mx-1"/> MTN MoMo</span>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: []
})
export class FooterComponent implements OnInit {
  currentLang: Language = 'fr';

  constructor(private languageService: LanguageService) {}

  ngOnInit(): void {
    this.languageService.currentLang$.subscribe(lang => {
      this.currentLang = lang;
    });
  }

  onLanguageChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const selectedLang = selectElement.value as Language;
    this.languageService.setLanguage(selectedLang);
  }
}
