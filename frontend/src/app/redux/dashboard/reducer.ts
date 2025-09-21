import { ActionTypes } from "./action";
import { IDashboardResponse } from "./types"


const initialState: IDashboardResponse = {
    
}

interface IAction {
    type: string;
    payload?: any;
}

const dashboardReducer = (
    state: IDashboardResponse = initialState,
    action: IAction
): IDashboardResponse => {
    switch (action.type) {

        case ActionTypes.SET_TREE_MAP_LIST: {
            return {
                ...state,
                tree_list: {
                    data: action.payload.data,
                },
            };
        }
        default:
            return state;
    }
}

export default dashboardReducer