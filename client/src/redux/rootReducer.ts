import { combineReducers } from 'redux';
import featureReducer from '../features'; // Adjust the import based on your feature structure

const rootReducer = combineReducers({
  feature: featureReducer,
  // Add other reducers here as needed
});

export default rootReducer;