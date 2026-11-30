import { Component, OnInit, signal, computed } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CaseStudy } from '../../models/case-study.model';
import { CaseStudyService } from '../../services/case-study.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environments';

@Component({
  selector: 'app-admin',
  imports: [RouterLink, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
  standalone: true
})
export class Admin implements OnInit {

  workItems = signal<CaseStudy[]>([]);
  searchWord = signal('');
  serverStatus = signal<string>('Checking...');
  memoryUsedMb = signal<string>('—');
  requestCount = signal<string>('—');

  private actuatorUrl = environment.apiUrl.replace('/api', '') + '/actuator';

  constructor(
    private caseStudyService: CaseStudyService,
    private authService: AuthService,
    private router: Router,
    private http: HttpClient
  ) { }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }


  ngOnInit(): void {
    this.loadCases();
    this.loadServerStats();
  }

  loadServerStats(): void {
    this.http.get<{ status: string }>(`${this.actuatorUrl}/health`).subscribe({
      next: res => this.serverStatus.set(res.status),
      error: () => this.serverStatus.set('DOWN')
    });

    const token = localStorage.getItem('auth_token');
    const headers = new HttpHeaders({ 'Authorization': `Bearer ${token}` });

    this.http.get<any>(`${this.actuatorUrl}/metrics/jvm.memory.used`, { headers }).subscribe({
      next: res => {
        const bytes = res?.measurements?.[0]?.value ?? 0;
        this.memoryUsedMb.set(`${Math.round(bytes / (1024 * 1024))} MB`);
      },
      error: () => this.memoryUsedMb.set('Unavailable')
    });

    this.http.get<any>(`${this.actuatorUrl}/metrics/http.server.requests`, { headers }).subscribe({
      next: res => {
        const count = res?.measurements?.find((m: any) => m.statistic === 'COUNT')?.value ?? 0;
        this.requestCount.set(String(Math.round(count)));
      },
      error: () => this.requestCount.set('Unavailable')
    });
  }

  filteredCases = computed(() => {
    const search = this.searchWord().toLowerCase();
    const cases = this.workItems();

    if (!search) {
      return cases;
    }
    return cases.filter(c => c.title.toLowerCase().includes(search));
  })

  loadCases(): void {
    console.log('Fetching cases from service...');
    this.caseStudyService.getCaseStudies().subscribe({
      next: data => {
        console.log('Successfully fetched cases:', data);
        this.workItems.set(data);
      },
      error: err => {
        console.log('Error fetching case studsies', err);
      }
    });
  }

  deleteCase(slug: string, title?: string): void {
    if (confirm(`Are you sure you want to delete "${title || slug}"?`)) {
      this.caseStudyService.deleteCaseStudy(slug).subscribe({
        next: () => {
          console.log('Case deleted successfully');
          this.loadCases();
        },
        error: err => {
          console.log('Error deleting case', err);
        }
      });
    }
  }
}

