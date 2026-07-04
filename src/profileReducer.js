const initialState = {
    profiles: [],
    averageAge: 0
}

const profileReducer = (state = initialState, action) => {

    switch(action.type){

        case "profile/added":

            return {
                ...state,
                profiles: [...state.profiles, action.payload]
            }

        case "profile/removed":

            return {
                ...state,
                profiles: state.profiles.filter(
                    profile => profile.id !== action.payload
                )
            }

        case "profile/calculateAverageAge":

            const totalAge = state.profiles.reduce(
                (acc, profile) => acc + profile.age,
                0
            )

            return {
                ...state,
                averageAge:
                    state.profiles.length === 0
                        ? 0
                        : totalAge / state.profiles.length
            }

        default:
            return state
    }

}

export default profileReducer;