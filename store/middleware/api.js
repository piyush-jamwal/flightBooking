import * as actions from '../actions/actions.js';
const middleware =
  ({dispatch, getState}) =>
  next =>
  action => {
    if (action.type !== actions.callBegan.type) return next(action);
    const {url, method, onStart, onSuccess, onFailed} = action.payload;
    if (onStart) dispatch({type: onStart});
    (async () => {
      try {
        let result = await fetch(url, {method});
        if (result.ok) {
          let response = await result.json();
          if (onSuccess) dispatch({type: onSuccess, payload: response});
        } else {
          if (onFailed) dispatch({type: onFailed, payload: result});
        }
      } catch (error) {
        // for Specific
        if (onFailed) dispatch({type: onFailed, payload: error});
      }
    })();
    return next(action);
  };
export default middleware;
