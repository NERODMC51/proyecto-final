
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { NuevoUsuario, UsuarioRegistrado } from '../models/usuario.model';
import { ejecutarPeticion } from '../utils/peticion-api';

const MENSAJE_BD_SIN_CONFIGURAR =
  'La base de datos de usuarios todavía no está configurada. Completá "usuariosApiUrl" en src/environments/environment.ts con la URL de tu recurso "usuarios" de MockAPI.';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private readonly http = inject(HttpClient);
  private readonly url = environment.usuariosApiUrl.trim();

  // Busca el usuario dentro de todos los registros de MockAPI.
  buscarPorNombreUsuario(
    nombreUsuario: string
  ): Observable<UsuarioRegistrado | null> {

    return this.ejecutar(() =>
      this.http.get<UsuarioRegistrado[]>(this.url).pipe(
        map((lista) =>
          lista.find(
            (u) =>
              u.nombreUsuario.trim().toLowerCase() ===
              nombreUsuario.trim().toLowerCase()
          ) ?? null
        )
      )
    );
  }

  // Registra un usuario nuevo.
  crear(usuario: NuevoUsuario): Observable<UsuarioRegistrado> {
    return this.ejecutar(() =>
      this.http.post<UsuarioRegistrado>(this.url, usuario)
    );
  }

  // Actualiza los datos del usuario.
  actualizar(usuario: UsuarioRegistrado): Observable<UsuarioRegistrado> {
    return this.ejecutar(() =>
      this.http.put<UsuarioRegistrado>(
        `${this.url}/${usuario.id}`,
        usuario
      )
    );
  }

  private ejecutar<T>(peticion: () => Observable<T>): Observable<T> {
    return ejecutarPeticion(
      this.url,
      MENSAJE_BD_SIN_CONFIGURAR,
      peticion
    );
  }
}
