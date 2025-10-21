import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Booth } from '../models/booth.model';
import { Session } from '../models/session.model';

@Injectable({ providedIn: 'root' })
export class BoothService {
  private baseUrl = 'https://localhost:7121/api/GameBooths';

  constructor(private http: HttpClient) {}

  getBooths(): Observable<Booth[]> {
    return this.http.get<Booth[]>(this.baseUrl);
  }

  addBooth(booth: Booth): Observable<Booth> {
    return this.http.post<Booth>(this.baseUrl, booth);
  }

  startSession(boothId: number, session: Session): Observable<any> {
    return this.http.post(`${this.baseUrl}/${boothId}/start`, session);
  }

  stopSession(boothId: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/${boothId}/stop`, {});
  }
}
