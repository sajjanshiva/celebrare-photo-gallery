export const initialState = {
  favourites: [],   
}

export function favouritesReducer(state, action) {
  switch (action.type) {

    // ADD_FAVOURITE: spread existing array, append the new ID at the end
    case 'ADD_FAVOURITE':
      return {
        ...state,
        favourites: [...state.favourites, action.payload],
      }

    // REMOVE_FAVOURITE: keep every ID EXCEPT the one we want to remove
    case 'REMOVE_FAVOURITE':
      return {
        ...state,
        favourites: state.favourites.filter(id => id !== action.payload),
      }

    // Safety default — return state unchanged if action is unknown
    default:
      return state
  }
}
