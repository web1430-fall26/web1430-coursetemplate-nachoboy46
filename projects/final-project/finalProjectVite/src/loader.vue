<script setup>
    //Not needed ig I just like having it here
</script>

<template>
  <div class="loader" role="status" aria-live="polite">
    <span class="loader-spinner" aria-hidden="true"></span>
    <span>Loading...</span>
  </div>
</template>

<style scoped> 
.loader{
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 1.5rem;
  color: var(--text, currentColor);
}

.loader-spinner{
  width: 1.5rem;
  height: 1.5rem;
  border: 3px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: loader-spin 0.8s linear infinite;
}

@keyframes loader-spin{
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce){
  .loader-spinner {
    animation: none;
  }
}
</style>