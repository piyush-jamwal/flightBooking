import * as actions from '../actions/actions.js';
const middleware =
  ({dispatch, getState}) =>
  next =>
  async action => {
    if (action.type !== actions.callBegan.type) return next(action);
    const {url, method, onStart, onSuccess, onFailed} = action.payload;
    if (onStart) dispatch({type: onStart});
    try {
      let result = await fetch(url, {method});
      if (result.ok) {
        let response = await result.json();
        if (onSuccess) dispatch({type: onSuccess, payload: response});
        return Promise.resolve(response);
      } else {
        if (onFailed) dispatch({type: onFailed, payload: result});
        return Promise.resolve(result);
      }
    } catch (error) {
      // for Specific
      if (onFailed) dispatch({type: onFailed, payload: error});
      return Promise.reject(error.message);
    }
  };
export default middleware;
