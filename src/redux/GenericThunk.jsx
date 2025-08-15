// thunks/apiThunks.js

import { apiRequest, apiError } from './GenericAction';

export const createApiThunk = (apiFunction, requestType, successType, errorType,key) => {
  return async (dispatch, getState) => {
    dispatch(apiRequest(requestType, null));

    try {
      const response = await apiFunction(); // Call your API function here
      dispatch(apiRequest(successType,{[key]: response.data}));
    } catch (error) {
      dispatch(apiError(errorType,{[key]: error.message || 'An error occurred'}));
    }
  };
};
