<template>
  <ul class="side-nav">
    <template v-for="(item, idx) in filteredRoutes || []" :key="idx">
      <template v-if="item.meta">
        <li v-if="item.meta.isTitle" class="side-nav-title">
          {{ item.meta.label }}
        </li>

        <template v-if="item.children">
          <template
            v-for="(child, idx) in filterChildren(item.children)"
            :key="idx"
          >
            <!--two level nested-->
            <li
              v-if="child.children && child.meta"
              class="side-nav-item"
              :class="{ active: parent && child.meta.key === parent.meta?.key }"
            >
              <a
                class="side-nav-link"
                v-b-toggle="child.meta.key"
                role="button"
              >
                <span class="menu-icon"><i :class="child.meta.icon"></i></span>
                <span class="menu-text"> {{ child.meta.label }} </span>
                <span class="menu-arrow"></span>
              </a>
              <b-collapse
                :id="child.meta.key"
                :visible="parent && child.meta.key === parent.meta?.key"
              >
                <ul class="sub-menu">
                  <li
                    v-for="(item, idx) in filterChildren(child.children)"
                    class="side-nav-item"
                    :class="{ active: item.name === currentRoute }"
                  >
                    <router-link
                      v-if="item.meta"
                      :to="{ name: item.name }"
                      :target="item.meta.target"
                      class="side-nav-link"
                      :class="{ active: item.name === currentRoute }"
                    >
                      <span class="menu-text">{{ item.meta.label }}</span>
                      <b-badge
                        :variant="null"
                        pill
                        v-if="item.meta.badge"
                        class="rounded float-end"
                        :class="`bg-${item.meta.badge.variant}`"
                      >
                        {{ item.meta.badge.text }}
                      </b-badge>

                      <b-badge
                        :variant="null"
                        v-if="item.meta.tooltip"
                        class="p-0 menu-alert fs-16"
                        :class="`text-${item.meta.tooltip.variant}`"
                      >
                        <i
                          :class="item.meta.tooltip.icon"
                          v-b-tooltip="item.meta.tooltip.text"
                        ></i>
                      </b-badge>
                    </router-link>
                  </li>
                </ul>
              </b-collapse>
            </li>

            <!--one level nested-->
            <li
              v-else
              class="side-nav-item"
              :class="{ active: child.name === currentRoute }"
            >
              <router-link
                v-if="child.meta"
                :to="{ name: child.name }"
                :target="child.meta.target"
                class="side-nav-link"
                :class="{ active: child.name === currentRoute }"
              >
                <span class="menu-icon"><i :class="child.meta.icon"></i></span>
                <span class="menu-text"> {{ child.meta.label }} </span>

                <b-badge
                  :variant="null"
                  pill
                  v-if="child.meta.badge"
                  class="rounded float-end"
                  :class="`bg-${child.meta.badge.variant}`"
                >
                  {{ child.meta.badge.text }}
                </b-badge>

                <b-badge
                  :variant="null"
                  v-if="child.meta.tooltip"
                  class="p-0 menu-alert fs-16"
                  :class="`text-${child.meta.tooltip.variant}`"
                >
                  <i
                    :class="child.meta.tooltip.icon"
                    v-b-tooltip="child.meta.tooltip.text"
                  ></i>
                </b-badge>
              </router-link>
            </li>
          </template>
        </template>
      </template>
    </template>
  </ul>
</template>

<script setup lang="ts">
import { allRoutes } from "@/router/routes";
import router from "@/router";
import {
  getActiveItem,
  getParentOfActiveItem,
} from "@/layouts/partials/components/menu";
import type { RouteRecordRaw } from "vue-router";
import { computed } from "vue";
import { usePermissions } from "@/composables/usePermissions";

const { can } = usePermissions();

const currentRoute = router.currentRoute.value.name;

const active: RouteRecordRaw | null = getActiveItem(currentRoute);
let parent: RouteRecordRaw | null;
if (active) {
  parent = getParentOfActiveItem(active.meta?.parentKey ?? "");
}

const hasAccessToRoute = (route: RouteRecordRaw): boolean => {
  const permissions = route.meta?.permissions as string[] | undefined;

  if (!permissions || permissions.length === 0) {
    return true;
  }

  return permissions.some((permission) => can(permission));
};

const hasAccessToAnyChild = (
  children: RouteRecordRaw[] | undefined
): boolean => {
  if (!children) return false;
  return children.some((child) => {
    if (child.children) {
      return hasAccessToAnyChild(child.children);
    }
    return hasAccessToRoute(child);
  });
};

const filteredRoutes = computed(() => {
  return allRoutes.filter((route) => {
    if (route.meta?.isTitle) {
      return hasAccessToAnyChild(route.children);
    }
    return hasAccessToRoute(route);
  });
});

const filterChildren = (
  children: RouteRecordRaw[] | undefined
): RouteRecordRaw[] => {
  if (!children) return [];

  return children
    .filter((child) => {
      if (child.children) {
        const filteredSubChildren = filterChildren(child.children);
        return filteredSubChildren.length > 0;
      }
      return hasAccessToRoute(child);
    })
    .map((child) => {
      if (child.children) {
        return {
          ...child,
          children: filterChildren(child.children),
        };
      }
      return child;
    });
};
</script>
