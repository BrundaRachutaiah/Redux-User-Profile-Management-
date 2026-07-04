export const addProfile = (profile) => {

    return {
        type: "profile/added",
        payload: profile
    }

}

export const removeProfile = (id) => {

    return {
        type: "profile/removed",
        payload: id
    }

}

export const calculateAverageAge = () => {

    return {
        type: "profile/calculateAverageAge"
    }

}