<script>
  import Radio from '../icons/Radio.svelte';
  import { colorKeys, colorFor, state, actions } from '../utils';
</script>

<div class="flex flex-wrap" role="radiogroup">
  {#each colorKeys as key, i}
    <div
      aria-label={key}
      aria-checked={state.pick === key}
      role="radio"
      tabindex="0"
      title={key}
      onclick={() => actions.updatePick(key)}
      onkeydown={e => e.key === 'Enter' && actions.updatePick(key)}
    >
      <Radio hex={colorFor(key)} selected={state.pick === key} />
    </div>
  {/each}
</div>
