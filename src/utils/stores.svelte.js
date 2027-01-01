import { sample } from './funnelDefs';

// NOTE:  modules can't export a $state variable that gets reassigned, so
// everything lives on one object.  read it as state.pick, never destructured,
// or the components won't update...
const state = $state({
  count: 0,
  pick: 'bada55',
  values: [...sample],
});

const actions = {
  refresh: () => {
    state.count += 1;
    state.values = sample.map(() => Math.floor(Math.random() * 100));
  },
  reset: () => {
    state.count = 0;
    state.values = [...sample];
  },
  updatePick: key => {
    state.pick = key;
  },
};

export { actions, state };
