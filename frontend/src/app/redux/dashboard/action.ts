import { IDashboardResponse } from "./types"



export const ActionTypes = {
    SET_TREE_MAP_LIST: 'SET_TREE_MAP_LIST',
}


export const setTreeMapList = (payload: IDashboardResponse) => {
    return {
        type: ActionTypes.SET_TREE_MAP_LIST,
        payload
    }
}

