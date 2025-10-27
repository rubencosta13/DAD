<template>
  <nav class="flex flex-row justify-between p-5 max-w-full align-middle">
    <div class="text-xl align-middle">
      <router-link to="/"> 🧠 Memory Game</router-link>
    </div>
    <NavigationMenu>
      <NavigationMenuList class="justify-around gap-20">
        <NavigationMenuItem>
          <NavigationMenuTrigger>Games</NavigationMenuTrigger>
          <NavigationMenuContent>
            <li>
              <NavigationMenuLink as-child>
                <router-link to="/games/singleplayer"> SinglePlayer Game </router-link>
              </NavigationMenuLink>
              <NavigationMenuLink>
                <router-link to="/games/multiplayer"> MultiPlayer Game </router-link>
              </NavigationMenuLink>
            </li>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink>
            <router-link to="/about"> About </router-link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  </nav>
  <div>
    <main>
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { RouterLink, RouterView } from 'vue-router'
</script>

<style></style>
`
