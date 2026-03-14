
let initial = {
    dataSource: [
        {
            key: 1,
            name: 'Mike',
            age: 32,
            address: '10 Downing Street',
        },
        {
            key: 2,
            name: 'John',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
        {
            key: 3,
            name: 'Johnas',
            age: 42,
            address: '10 Downing Street',
        },
    ],
}

const Reducer = (state = initial, action) => {
    switch (action.type) {
        case 'ADD_USER':
            const { name, age, address } = action.payload;
            return {
                ...state,
                dataSource: [
                    ...state.dataSource,
                    {
                        key: state.dataSource[state.dataSource.length - 1].key + 1,
                        name: name,
                        age: age,
                        address: address
                    }
                ]
            }

        case 'EDIT_USER':
            const edited = state.dataSource.map(item => item.key == action.payload.key ? action.payload : item);
            return {
                ...state,
                dataSource: edited
            }

        case 'DELETE_USER':
            const { key } = action.payload;
            const newdata = state.dataSource.filter(item => item.key !== key);
            return {
                ...state,
                dataSource: newdata
            }

        default:
            return state
    }
}

export default Reducer