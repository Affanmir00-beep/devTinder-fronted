



import { configureStore } from '@reduxjs/toolkit'
import userslice from './userslice.js'
import  feedreducer from './feedslice.js'
import connectionslice from './connectionslice.js'
import requestslice from './requestslice.js'

const appstore=configureStore ({

    reducer: {
        user: userslice,
        feed:feedreducer,
        connections: connectionslice,
        request: requestslice
    }

});
export default appstore