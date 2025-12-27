<template>
  <footer class="w-full mt-12 py-8 border-t border-titan-border bg-titan-dark">
    <div class="max-w-[1440px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
      <div class="flex items-center space-x-2 mb-4 md:mb-0">
        <div class="w-8 h-8 bg-titan-primary rounded-lg flex items-center justify-center">
          <img src="../assets//test4-img/128.png">
          <!-- <svg
            xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="lucide lucide-triangle w-5 h-5 text-white fill-current" aria-hidden="true">
            <path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
          </svg> -->
        </div><span class="text-white font-bold text-lg tracking-wide">Titan FIL</span>
      </div>
      <div v-show="false" class="flex items-center space-x-3 mb-4 md:mb-0"><a href="#"
          class="w-8 h-8 rounded-full bg-titan-card border border-titan-border flex items-center justify-center text-titan-muted hover:text-white hover:border-titan-primary hover:bg-titan-primary/10 transition-all"><svg
            xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="lucide lucide-message-square w-4 h-4" aria-hidden="true">
            <path
              d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z">
            </path>
          </svg></a><a href="#"
          class="w-8 h-8 rounded-full bg-titan-card border border-titan-border flex items-center justify-center text-titan-muted hover:text-white hover:border-titan-primary hover:bg-titan-primary/10 transition-all"><svg
            xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="lucide lucide-twitter w-4 h-4" aria-hidden="true">
            <path
              d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z">
            </path>
          </svg></a><a href="#"
          class="w-8 h-8 rounded-full bg-titan-card border border-titan-border flex items-center justify-center text-titan-muted hover:text-white hover:border-titan-primary hover:bg-titan-primary/10 transition-all"><svg
            xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="lucide lucide-disc w-4 h-4" aria-hidden="true">
            <circle cx="12" cy="12" r="10"></circle>
            <circle cx="12" cy="12" r="2"></circle>
          </svg></a><a href="#"
          class="w-8 h-8 rounded-full bg-titan-card border border-titan-border flex items-center justify-center text-titan-muted hover:text-white hover:border-titan-primary hover:bg-titan-primary/10 transition-all"><svg
            xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="lucide lucide-github w-4 h-4" aria-hidden="true">
            <path
              d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4">
            </path>
            <path d="M9 18c-4.51 2-5-2-7-2"></path>
          </svg></a><a href="#"
          class="w-8 h-8 rounded-full bg-titan-card border border-titan-border flex items-center justify-center text-titan-muted hover:text-white hover:border-titan-primary hover:bg-titan-primary/10 transition-all"><svg
            xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="lucide lucide-star w-4 h-4" aria-hidden="true">
            <path
              d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z">
            </path>
          </svg></a><a href="#"
          class="w-8 h-8 rounded-full bg-titan-card border border-titan-border flex items-center justify-center text-titan-muted hover:text-white hover:border-titan-primary hover:bg-titan-primary/10 transition-all"><svg
            xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="lucide lucide-refresh-cw w-4 h-4" aria-hidden="true">
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
            <path d="M21 3v5h-5"></path>
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
            <path d="M8 16H3v5"></path>
          </svg></a></div>
      <div class="text-sm text-titan-muted">© Copyright 2025 Titan FIL. All rights reserved.</div>
    </div>
  </footer>

</template>

<script>
export default {
  data() {
    return {};
  },
  methods: {
    open(url) {
      window.open(url);
    },
  },
};
</script>
