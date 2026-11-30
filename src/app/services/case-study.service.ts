import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from "../../environments/environments";
import { Observable } from "rxjs";
import { Injectable } from "@angular/core";
import { CaseStudy } from "../models/case-study.model";

@Injectable({
    providedIn: 'root',
})

export class CaseStudyService {
    private apiUrl = environment.apiUrl + '/case-studies';




    constructor(private http: HttpClient) { }

    private getAuthHeaders() {
        const token = localStorage.getItem('auth_token');
        return {
            headers: new HttpHeaders({
                'Authorization': `Bearer ${token}`
            })
        };
    }

    getCaseStudies(): Observable<CaseStudy[]> {
        return this.http.get<CaseStudy[]>(this.apiUrl);
    }

    getFeatured(): Observable<CaseStudy[]> {
        return this.http.get<CaseStudy[]>(`${this.apiUrl}/featured`);
    }

    getCaseStudyByTitle(title: string): Observable<CaseStudy> {
        return this.http.get<CaseStudy>(`${this.apiUrl}/${title}`)
    }

    getCaseStudyBySlug(slug: string): Observable<CaseStudy> {
        return this.http.get<CaseStudy>(`${this.apiUrl}/slug/${slug}`)
    }

    createCaseStudy(caseStudy: CaseStudy): Observable<CaseStudy> {
        return this.http.post<CaseStudy>(this.apiUrl, caseStudy, this.getAuthHeaders())
    }

    deleteCaseStudy(title: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${title}`, this.getAuthHeaders())
    }

    updateCaseStudy(title: string, caseStudy: CaseStudy): Observable<CaseStudy> {
        return this.http.put<CaseStudy>(`${this.apiUrl}/${title}`, caseStudy, this.getAuthHeaders())
    }
}