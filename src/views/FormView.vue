<template>
  <div class="card p-3">
    <h3>Formulario de Registro</h3>

    <form @submit.prevent="onSubmit" novalidate>
      <!-- Nombre -->
      <div class="form-group">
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
      <div class="form-group">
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
      <div class="form-group">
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

      <div class="d-flex align-items-center">
        <button :disabled="!isFormValid" class="btn btn-success mr-2">Agregar</button>
        <button type="button" class="btn btn-secondary" @click="limpiar">Limpiar</button>
      </div>
    </form>

    <!-- Tabla: se actualiza inmediatamente cuando se agrega un registro -->
    <div class="mt-4">
      <h5>Registros</h5>
      <table class="table table-striped table-bordered">
        <thead class="thead-light">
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
          <tr v-for="(r, idx) in registros" :key="idx">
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
</template>

<script>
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
      registros: [] // aquí quedan los datos válidos agregados
    }
  },
  computed: {
    isFormValid() {
      // formulario válido si no hay errores y todos los campos no vacíos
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
    validateField(field) {
      // limpia error previo
      this.errors[field] = '';

      if (field === 'nombre') {
        if (!this.form.nombre || this.form.nombre.trim() === '') {
          this.errors.nombre = 'El nombre es requerido.'
        } else if (this.form.nombre.trim().length < 5 || this.form.nombre.trim().length > 15) {
          this.errors.nombre = 'El nombre debe tener entre 5 y 15 caracteres.'
        }
      }

      if (field === 'edad') {
        if (this.form.edad === null || this.form.edad === '') {
          this.errors.edad = 'La edad es requerida.'
        } else if (!Number.isInteger(Number(this.form.edad))) {
          this.errors.edad = 'La edad debe ser un número entero.'
        } else if (this.form.edad < 18 || this.form.edad > 120) {
          this.errors.edad = 'La edad debe estar entre 18 y 120 años.'
        }
      }

      if (field === 'email') {
        const email = (this.form.email || '').trim()
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!email) {
          this.errors.email = 'El email es requerido.'
        } else if (!emailRegex.test(email)) {
          this.errors.email = 'El email no tiene un formato válido.'
        }
      }
    },

    validarTodo() {
      // valida todos los campos (útil antes de agregar)
      this.validateField('nombre')
      this.validateField('edad')
      this.validateField('email')
      // si no hay errores, devuelve true
      return !this.errors.nombre && !this.errors.edad && !this.errors.email
    },

    onSubmit() {
      // Al presionar Agregar
      if (this.validarTodo()) {
        // agregar copia del objeto
        this.registros.push({
          nombre: this.form.nombre.trim(),
          edad: this.form.edad,
          email: this.form.email.trim()
        })
        // limpiar formulario (pero puedes mantener si preferís)
        this.limpiar()
      }
    },

    limpiar() {
      this.form.nombre = ''
      this.form.edad = null
      this.form.email = ''
      this.errors = {}
    },

    eliminar(index) {
      this.registros.splice(index, 1)
    }
  }
}
</script>
