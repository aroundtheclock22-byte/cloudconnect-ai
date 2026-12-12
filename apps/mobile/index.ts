import { registerRootComponent } from 'expo';
import App from './src/App';
import { registerBackgroundHandlers } from './src/lib/calling';

registerBackgroundHandlers(); // incoming-call handlers must exist before the UI mounts (cold start from a push)
registerRootComponent(App);
