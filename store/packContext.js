import { createContext, useReducer } from 'react';

// Context + useReducer for pack state
// Every services/http.js call pairs with a dispatch here
export const PackContext = createContext({
  items: [],
  tripDate: null,
  setItems: (items) => {},
  addItem: (item) => {},
  updateItem: (id, item) => {},
  deleteItem: (id) => {},
  setTripDate: (tripDate) => {},
});

function packReducer(state, action) {
  switch (action.type) {
    case 'SET_ITEMS':
      return { ...state, items: action.payload };
    case 'ADD_ITEM':
      return { ...state, items: [action.payload, ...state.items] };
    case 'UPDATE_ITEM': {
      const updatedItems = state.items.map((item) =>
        item.id === action.payload.id
          ? { ...item, ...action.payload.data }
          : item
      );
      return { ...state, items: updatedItems };
    }
    case 'DELETE_ITEM':
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    case 'SET_TRIP_DATE':
      return { ...state, tripDate: action.payload };
    default:
      return state;
  }
}

function PackContextProvider({ children }) {
  const [state, dispatch] = useReducer(packReducer, {
    items: [],
    tripDate: null,
  });

  function setItems(items) {
    dispatch({ type: 'SET_ITEMS', payload: items });
  }

  function addItem(item) {
    dispatch({ type: 'ADD_ITEM', payload: item });
  }

  function updateItem(id, data) {
    dispatch({ type: 'UPDATE_ITEM', payload: { id, data } });
  }

  function deleteItem(id) {
    dispatch({ type: 'DELETE_ITEM', payload: id });
  }

  function setTripDate(tripDate) {
    dispatch({ type: 'SET_TRIP_DATE', payload: tripDate });
  }

  const value = {
    items: state.items,
    tripDate: state.tripDate,
    setItems,
    addItem,
    updateItem,
    deleteItem,
    setTripDate,
  };

  return (
    <PackContext.Provider value={value}>{children}</PackContext.Provider>
  );
}

export default PackContextProvider;
