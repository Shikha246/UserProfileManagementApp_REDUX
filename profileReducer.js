import { ADD_PROFILE,REMOVE_PROFILE,CALCULATE_AVERAGE_AGE } from "./action";
const initialState = {profiles:[], averageAge:0};// Each profile object should look like: { id: 1, name: 'Alice', age: 25 }
const profileReducer = (state = initialState,action)=>{
    switch(action.type){
        case ADD_PROFILE:
            return {...state,profiles:[...state.profiles, action.payload]};
        case REMOVE_PROFILE:
            return {...state, profiles:state.profiles.filter((profile) => profile.id != action.payload)};
        case CALCULATE_AVERAGE_AGE:
            //  If the array is empty, average age is 0 to avoid division by zero (NaN)
            if (state.profiles.length === 0){
                return{...state,averageAge:0};
            }
            const totalAge = state.profiles.reduce((acc,profile) => acc + profile.age,0);
            const calculatedAverage = totalAge /state.profiles.length;

            return {...state,averageAge: calculatedAverage};
        default:
            return state;
    }
};
export default profileReducer;