import { Component, computed, Input, input, Output, EventEmitter} from '@angular/core';
import { type User } from "./user.model";
import { CardComponent } from "../shard/card/card.component";

@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
  imports: [CardComponent]
})
export class UserComponent {
  @Input({required: true}) user!: User;
  @Input({required: true}) selected!: boolean;
  @Output() select = new EventEmitter<string>();
  //avatar = input.required<string>();//option 2: using signals for inputs
  //name = input.required<string>();
  //userImageUrl = computed(() => 'assets/users/' + this.avatar());

  get userImageUrl() {
    return 'assets/users/' + this.user.avatar;
  }
  onSelectUser() {
    this.select.emit(this.user.id);
  }
}