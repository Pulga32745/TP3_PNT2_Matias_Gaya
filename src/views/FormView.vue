<template>
  <div class="container mt-4">
    <div class="card p-3 shadow">
      <h3 class="mb-3 text-primary text-center">Formulario de Registro</h3>

      <!-- FORMULARIO -->
      <form @submit.prevent="onSubmit" novalidate>
        <!-- Nombre -->
        <div class="form-group mb-3">
          <label for="nombre">Nombre</label>
          <input
            id="nombre"
            v-model="form.nombre"
            @input="validateField('nombre')"
            type="text"
            class="form-control"
            :class="{ 'is-invalid': errors.nombre }"
            placeholder="5 a 15 caracteres"
          />
          <div class="invalid-feedback" v-if="errors.nombre">{{ errors.nombre }}</div>
        </div>

        <!-- Edad -->
        <div class="form-group mb-3">
          <label for="edad">Edad</label>
          <input
            id="edad"
            v-model.number="form.edad"
            @input="validateField('edad')"
            type="number"
            class="form-control"
            :class="{ 'is-invalid': errors.edad }"
            placeholder="18 a 120"
          />
          <div class="invalid-feedback" v-if="errors.edad">{{ errors.edad }}</div>
        </div>

        <!-- Email -->
        <div class="form-group mb-3">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="form.email"
            @input="validateField('email')"
            type="email"
            class="form-control"
            :class="{ 'is-invalid': errors.email }"
            placeholder="ejemplo@dominio.com"
          />
          <div class="invalid-feedback" v-if="errors.email">{{ errors.email }}</div>
        </div>

        <div class="d-flex justify-content-between">
          <button :disabled="!isFormValid" class="btn btn-success">Agregar</button>
          <button type="button" class="btn btn-secondary" @click="limpiar">Limpiar</button>
        </div>
      </form>

      <!-- TABLA -->
      <div class="mt-4">
        <h5 class="text-center">Usuarios Registrados</h5>
        <table class="table table-striped table-bordered mt-2">
          <thead class="table-primary">
            <tr>
              <th>Nombre</th>
              <th>Edad</th>
              <th>Email</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="registros.length === 0">
              <td colspan="4" class="text-center">No hay registros aún</td>
            </tr>
            <tr v-for="(r, idx) in registros" :key="r.id">
              <td>{{ r.nombre }}</td>
              <td>{{ r.edad }}</td>
              <td>{{ r.email }}</td>
              <td>
                <button class="btn btn-sm btn-danger" @click="eliminar(idx)">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'FormView',
  data() {
    return {
      form: {
        nombre: '',
        edad: null,
        email: ''
      },
      errors: {},
      registros: [],
      
      apiUrl: 'https://690beb956ad3beba00f68e06.mockapi.io/usuarios'
     
    }
  },
  mounted() {
    this.obtenerUsuarios()
  },
  computed: {
    isFormValid() {
      return (
        !this.errors.nombre &&
        !this.errors.edad &&
        !this.errors.email &&
        this.form.nombre.trim() !== '' &&
        this.form.edad !== null &&
        this.form.email.trim() !== ''
      )
    }
  },
  methods: {
    async obtenerUsuarios() {
      try {
        const res = await axios.get(this.apiUrl)
        this.registros = res.data
      } catch (error) {
        console.error('Error al obtener usuarios:', error)
      }
    },
    validateField(field) {
      this.errors[field] = ''

      if (field === 'nombre') {
        if (!this.form.nombre.trim()) {
          this.errors.nombre = 'El nombre es requerido.'
        } else if (this.form.nombre.trim().length < 5 || this.form.nombre.trim().length > 15) {
          this.errors.nombre = 'El nombre debe tener entre 5 y 15 caracteres.'
        }
      }

      if (field === 'edad') {
        if (!this.form.edad) {
          this.errors.edad = 'La edad es requerida.'
        } else if (this.form.edad < 18 || this.form.edad > 120) {
          this.errors.edad = 'La edad debe estar entre 18 y 120 años.'
        }
      }

      if (field === 'email') {
        const email = this.form.email.trim()
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!email) {
          this.errors.email = 'El email es requerido.'
        } else if (!emailRegex.test(email)) {
          this.errors.email = 'El email no tiene un formato válido.'
        }
      }
    },
    validarTodo() {
      this.validateField('nombre')
      this.validateField('edad')
      this.validateField('email')
      return !this.errors.nombre && !this.errors.edad && !this.errors.email
    },
    async onSubmit() {
      if (!this.validarTodo()) return

      const nuevoUsuario = {
        nombre: this.form.nombre.trim(),
        edad: this.form.edad,
        email: this.form.email.trim()
      }

      try {
        await axios.post(this.apiUrl, nuevoUsuario)
        this.limpiar()
        this.obtenerUsuarios()
      } catch (error) {
        console.error('Error al guardar el usuario:', error)
      }
    },
    limpiar() {
      this.form.nombre = ''
      this.form.edad = null
      this.form.email = ''
      this.errors = {}
    },
    async eliminar(index) {
      const usuario = this.registros[index]
      try {
        await axios.delete(`${this.apiUrl}/${usuario.id}`)
        this.obtenerUsuarios()
      } catch (error) {
        console.error('Error al eliminar usuario:', error)
      }
    }
  }
}
</script>

<style scoped>
.container {
  max-width: 700px;
}
</style>
