<template>
<component data-ui="typography" :class="[getSize,getWeight,getColor,getPosition]" :is="tag || 'div'">
  <slot />
</component>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import type { Props} from '../types/typography';
defineOptions({ name: 'UITypography'})
const props = defineProps<Props>();

const getSize = computed(() => {
  return props.size ? `ui-typography--${props.size}` : ''
})
const getWeight = computed(() => {
  return props.weight ? `ui-typography--${props.weight}` : ''
})

const getColor = computed(() => {
  return props.color ? `${props.color}` : ''
})
const getPosition = computed(() => {
  return props.position ? `ui-typography--${props.position}` : ''
})

</script>
<style lang="scss">
.ui-typography {
  &--100 {
    font-size: 0.75rem;
    line-height: 1rem;
  }
  &--200 {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
  &--300 {
    font-size: 1rem;
    line-height: 1.5rem;
  }
  &--400 {
    font-size: 1.125rem;
    line-height: 1.75rem;
  }
  &--500 {
    font-size: 1.25rem;
    line-height: 1.75rem;
  }
  &--600 {
    font-size: 1.5rem;
    line-height: 2rem;
  }
  &--700 {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
  &--800 {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
  &--900 {
    font-size: 3rem;
    line-height: 1;
  }
  &--1000 {
    font-size: 3.75rem;
    line-height: 1;
  }
    &--light {
        font-weight: 300;
    }
    &--normal {
        font-weight: 400;
    }
    &--semibold {
        font-weight: 700;
    }
    &--bold {
        font-weight: 900;
    }
    &--left {
        text-align: left;
    }
    &--center {
        text-align: center;
    }
    &--right {
        text-align: right;
    }
}
</style>