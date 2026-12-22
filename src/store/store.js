import {configureStore} from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import auth from './authSlice';
import sims from './simSlice';
import events from './eventSlice';

const messages = {
  'sims/refreshProfile': 'Current life summary refreshed.',
  'events/personal': 'Personal update recorded.',
  'events/edit': 'Journal entry updated.',
  'events/delete': 'Journal entry deleted.',
  'auth/login': 'Welcome back.',
  'auth/register': 'Your account is ready.',
  'sims/create': 'Your Sim is ready to meet you.',
  'sims/update': 'Character updated.',
  'sims/delete': 'Sim removed.',
  'sims/relationship': 'Connection saved.',
  'events/submit': 'A new chapter has unfolded.',
  'events/random': 'A little inspiration for your next turn.',
  'events/intervene': 'Your choice has shaped the story.'
};
const notifications = () => next => action => {
  const result = next(action);
  if (action.type?.endsWith('/fulfilled')) {
    const message = messages[action.type.replace('/fulfilled', '')];
    if (message) toast.success(message);
  }
  if (action.type?.endsWith('/rejected') && !action.meta?.aborted) {
    const message = String(action.payload || action.error?.message || 'Something went wrong. Please try again.');
    toast.error(message, {id: message});
  }
  return result;
};
export default configureStore({
  reducer: {auth, sims, events},
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(notifications)
});
