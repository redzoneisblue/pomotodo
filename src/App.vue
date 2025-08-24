<template>
  <div id="app-container">
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/completed">Completed</router-link>
    </nav>
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <Transition name="slide" mode="out-in">
          <component :is="Component" />
        </Transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
</script>

<style>
#app-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--nuxt-dark-bg);
  color: var(--nuxt-text-color);
}

nav {
  padding: 2rem;
  text-align: center;
  background-color: var(--nuxt-dark-bg);
  border-bottom: 1px solid var(--nuxt-border-color);
}

nav a {
  font-weight: 500;
  color: var(--nuxt-text-color);
  text-decoration: none;
  margin: 0 0.5rem;
  padding: 0.8rem 1.2rem;
  border-radius: 1rem;
  transition: all 0.3s ease;
}

nav a:hover {
  background-color: rgba(0, 0, 0, 0.2);
  transform: translateY(-2px);
}

nav a.router-link-exact-active {
  background-color: var(--nuxt-green);
  color: var(--nuxt-dark-bg);
  transform: translateY(-2px);
}

.main-content {
  display: flex;
  gap: 2rem;
  padding: 2rem;
  background-color: var(--nuxt-light-bg);
  border-radius: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  width: 85vw;
  margin: 1rem auto;
  flex-grow: 1;
}

/* Slide transition styles */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.slide-enter-from {
  transform: translateX(20px);
  opacity: 0;
}

.slide-leave-to {
  transform: translateX(-20px);
  opacity: 0;
}
</style>