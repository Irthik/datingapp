import { inject, Service } from '@angular/core';
import { AccountService } from './account-service';
import { Observable, of } from 'rxjs';
import { LikesService } from './likes-service';

@Service()
export class InitService {
    private accountService = inject(AccountService);
    private likeService = inject(LikesService);

    init() {
        const useerString = localStorage.getItem('user');
        if (!useerString) return of(null);
        const user = JSON.parse(useerString);
        this.accountService.currentUser.set(user);
        this.likeService.getLikeIds();

        return of(null);
    }
}
