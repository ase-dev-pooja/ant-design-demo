
export const addNewuser = (name, age, address) => (
    {
        type: 'ADD_USER',
        payload: {
            name: name,
            age: age,
            address: address
        }
    }
)

export const edituser = (key, name, age, address) => (
    {
        type: 'EDIT_USER',
        payload: {
            key: key,
            name: name,
            age: age,
            address: address
        }
    }
)

export const deleteUsers = (key) => (
    {
        type: 'DELETE_USER',
        payload: {
            key: key
        }
    }
)