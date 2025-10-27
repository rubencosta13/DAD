<template>
  <div class="bg-gradient-to-br from-slate-50 to-slate-100 px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
    <div class="space-y-8 mx-auto max-w-4xl">
      <div class="space-y-2 text-center">
        <h1 class="font-bold text-slate-900 text-4xl tracking-tight">
          Distributed Application Development
        </h1>
        <p class="text-slate-600 text-lg">Worksheet 2 - About Page</p>
      </div>

      <div class="bg-white shadow-sm p-6 border border-slate-200 rounded-lg">
        <p class="text-slate-700 leading-relaxed">
          This is the about page for Worksheet 2, where we will be exploring the basics of
          <span class="font-semibold text-emerald-600">VueJS</span>,
          <span class="font-semibold text-red-600">Laravel</span>, and
          <span class="font-semibold text-blue-600">SocketIO</span>.
        </p>
      </div>

      <section class="bg-white shadow-sm border border-slate-200 rounded-lg overflow-hidden">
        <div class="bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-4">
          <h3 class="flex items-center gap-2 font-semibold text-white text-xl">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            REST API
          </h3>
        </div>
        <div class="space-y-4 p-6">
          <div class="flex justify-between items-center py-3 border-slate-100 border-b">
            <span class="font-medium text-slate-600 text-sm">API Name</span>
            <span class="bg-slate-100 px-3 py-1 rounded-md font-semibold text-slate-900 text-base">
              {{ api.name }}
            </span>
          </div>
          <div class="flex justify-between items-center py-3">
            <span class="font-medium text-slate-600 text-sm">API Version</span>
            <span
              class="inline-flex items-center bg-emerald-100 px-3 py-1 rounded-full font-medium text-emerald-800 text-sm"
            >
              v{{ api.version }}
            </span>
          </div>
        </div>
      </section>

      <section class="bg-white shadow-sm border border-slate-200 rounded-lg overflow-hidden">
        <div class="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
          <h3 class="flex items-center gap-2 font-semibold text-white text-xl">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
              />
            </svg>
            Web Socket
          </h3>
        </div>
        <div class="space-y-6 p-6">
          <div class="flex justify-between items-center py-3 border-slate-100 border-b">
            <span class="font-medium text-slate-600 text-sm">Connection Status</span>
            <span
              :class="[
                'inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium',
                socket.connected ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800',
              ]"
            >
              <span
                :class="[
                  'w-2 h-2 rounded-full',
                  socket.connected ? 'bg-green-500 animate-pulse' : 'bg-red-500',
                ]"
              ></span>
              {{ socket.connected ? 'Connected' : 'Disconnected' }}
            </span>
          </div>

          <div class="space-y-4">
            <div>
              <label for="message" class="block mb-2 font-medium text-slate-700 text-sm">
                Send Message
              </label>
              <div class="flex gap-3">
                <Input
                  id="message"
                  v-model="message"
                  type="text"
                  placeholder="Type your message..."
                  class="flex-1"
                />
                <Button type="button" @click="socket.emit('echo', message)"> Send </Button>
              </div>
            </div>

            <div v-if="received" class="bg-slate-50 p-4 border border-slate-200 rounded-lg">
              <p class="mb-1 font-medium text-slate-500 text-xs">Received Message:</p>
              <p class="font-medium text-slate-900">{{ received }}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
<script setup>
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ref, onMounted, inject } from 'vue'

const socket = inject('socket')
const api = ref({})
const received = ref('')
const message = ref('Hello from VueJS')

socket.on('echo', (msg) => {
  received.value = msg
})

onMounted(async () => {
  const response = await fetch('http://localhost:8000/api/metadata', {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  })
  api.value = await response.json()
})
</script>
