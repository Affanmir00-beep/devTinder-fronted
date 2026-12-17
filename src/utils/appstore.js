



import { configureStore } from '@reduxjs/toolkit'
import userslice from './userslice.js'
import  feedreducer from './feedslice.js'
import connectionslice from './connectionslice.js'
const appstore=configureStore ({

    reducer: {
        user: userslice,
        feed:feedreducer,
        connections: connectionslice
    }

});
export default appstore