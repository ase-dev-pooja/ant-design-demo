import { createStore } from "redux";
import Reducer from './reducer';
import storage from 'redux-persist/lib/storage';
import { persistStore, persistReducer } from 'redux-persist';

const persistConfig = {
    key: 'root',
    storage,
}
const persistedReducer = persistReducer(persistConfig, Reducer)

let store = createStore(persistedReducer)
let persistor = persistStore(store)

export { store, persistor }