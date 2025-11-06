<template>
  <div class="card p-3">
    <h3>Usuarios - mockapi.io</h3>

    <div class="mb-3">
      <button class="btn btn-primary" @click="cargarUsuarios" :disabled="loading">
        {{ loading ? 'Cargando...' : 'Refrescar' }}
      </button>
    </div>

    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <table class="table table-striped" v-if="usuarios.length">
      <thead class="thead-light">
        <tr>
          <th>Nombre</th>
          <th>Email</th>
          <th>Edad</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="u in usuarios" :key="u.id">
          <td>{{ u.nombre }}</td>
          <td>{{ u.email }}</td>
          <td>{{ u.edad }}</td>
          <td>{{ u.telefono}}</td>
        </tr>
      </tbody>
    </table>

    <div v-else-if="!loading" class="text-muted">No hay usuarios cargados. Presioná "Refrescar".</div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'UsuariosView',
  data() {
    return {
      usuarios: [],
      loading: false,
      error: null,
      MOCKAPI_URL: 'https://690beb956ad3beba00f68e06.mockapi.io/usuarios'
    }
  },
  mounted() {
    // opcional: cargar automáticamente al entrar a la vista
    this.cargarUsuarios()
  },
  methods: {
    async cargarUsuarios() {
      this.loading = true
      this.error = null
      try {
        const res = await axios.get(this.MOCKAPI_URL)
        // suponemos que res.data es un array de objetos { nombre, email, telefono }
        this.usuarios = res.data
      } catch (err) {
        this.error = 'No se pudieron cargar los usuarios. Verifica la URL de mockapi y la conexión.'
        console.error(err)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>
