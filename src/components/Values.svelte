<script>
  import TwLabel from './TwLabel.svelte';
  import { state } from '../utils';
</script>

<div class="flex">
  <div class="flex flex-col">
    <div class="flex">
      <span class="mr-10px font-bold">color:</span>
      <span class="text-clrs-slate4 italic">{state.pick}</span>
    </div>
    <div class="mt-5px flex">
      <span class="mr-10px font-bold">sample:</span>
      <span class="text-clrs-slate4 italic">
        {state.count > 0 ? state.values : '...'}
      </span>
    </div>
  </div>
  <TwLabel />
</div>
