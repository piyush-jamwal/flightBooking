import {createAction} from '@reduxjs/toolkit';

export const callBegan = createAction('api/callBegan');
export const callSuccess = createAction('api/callSuccess');
export const callFailed = createAction('api/callFailed');
