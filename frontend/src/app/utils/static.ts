export const App_Url = {
    link: {
        INITIAL_URL: '/',
        ADD_VEHICLE: '/add-vehicle',
        SEARCH_VEHICLE : '/search-vehicle',

        ENDPOINT_LINKS : {
          AVAILABLE_VEHICLE :   '/api/vehicles/available',
          BOOK_VEHICLE : '/api/bookings/book-vehicle',
          ADD_VEHICLE : '/api/vehicles/add-vehicle'
        }
    },
    image: {
        company_logo: `${window.location.origin}/assets/icons/logo.png`,
        info: `${window.location.origin}/assets/icons/info.png`,
        boy_profile: `${window.location.origin}/assets/icons/boy.png`,
        calendar: `${window.location.origin}/assets/icons/calender.svg`,
        add_circle: `${window.location.origin}/assets/icons/add-circle.svg`,
        search: `${window.location.origin}/assets/icons/search.svg`,
    }
}


export const getSidebarContent = () => [
    // {
    //     title: "Dashboard",
    //     route: App_Url.link.INITIAL_URL,
    //     icon: App_Url.image.calendar
    // },
    {
        title: "Search Vehicle",
        route: App_Url.link.SEARCH_VEHICLE,
        icon: App_Url.image.search
    },
    {
        title: "Add Vehicle",
        route: App_Url.link.ADD_VEHICLE,
        icon: App_Url.image.add_circle
    },
]