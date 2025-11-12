import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);
  protected readonly title = signal('Dating App');
  protected members = signal<any[]>([]);

ngOnInit(): void {
    this.http.get('https://localhost:5001/api/members').subscribe({
      next: users => {
        this.members.set(users as any[]);
      },
      error: err => {
        console.error('Error fetching users:', err);
      },
      complete: () => {
        console.log('User fetch complete');
      }
    });
}
}
