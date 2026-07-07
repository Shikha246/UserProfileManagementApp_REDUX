export const ADD_PROFILE = `profile/added`
export const REMOVE_PROFILE = `profile/removed`
export const CALCULATE_AVERAGE_AGE = `profile/calculatedAverageAge`

export const addProfile = (data) => ({
    type: ADD_PROFILE,
    payload: data,
})

export const removeProfile = (id) =>({
    type: REMOVE_PROFILE,
    payload:id,
})

export const calculateAverageAge = () =>({
    type: CALCULATE_AVERAGE_AGE,
})